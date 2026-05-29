import React, { useEffect, useRef, useState } from 'react';
import { 
  Renderer, 
  Camera, 
  Transform, 
  Program, 
  Mesh, 
  Geometry, 
  Texture, 
  RenderTarget, 
  Vec2, 
  Vec3, 
  Quat, 
  Mat4, 
  Mat3 
} from 'ogl';

// Types for parsing buffers
interface PackedComponent {
  from: number;
  delta: number;
}

interface AttributeMeta {
  id: string;
  storageType: string;
  componentSize: number;
  needsPack?: boolean;
  packedComponents?: PackedComponent[];
}

interface BufferMetadata {
  vertexCount: number;
  indexCount: number;
  attributes: AttributeMeta[];
}

const getTypedArray = (typeStr: string) => {
  switch (typeStr) {
    case 'Float32Array': return Float32Array;
    case 'Uint16Array': return Uint16Array;
    case 'Uint32Array': return Uint32Array;
    case 'Int16Array': return Int16Array;
    case 'Int8Array': return Int8Array;
    case 'Uint8Array': return Uint8Array;
    default: return Float32Array;
  }
};

function parseBuffer(buffer: ArrayBuffer): { [key: string]: { data: any; size: number } } {
  const jsonLen = new Uint32Array(buffer, 0, 1)[0];
  const jsonBytes = new Uint8Array(buffer, 4, jsonLen);
  let jsonStr = '';
  for (let i = 0; i < jsonLen; i++) {
    jsonStr += String.fromCharCode(jsonBytes[i]);
  }
  const metadata: BufferMetadata = JSON.parse(jsonStr);
  const vertexCount = metadata.vertexCount;
  const indexCount = metadata.indexCount;
  
  const result: { [key: string]: { data: any; size: number } } = {};
  const attributes = metadata.attributes;
  let offset = 4 + jsonLen;
  
  for (let i = 0; i < attributes.length; i++) {
    const attr = attributes[i];
    const attrId = attr.id;
    const count = attrId === 'indices' ? indexCount : vertexCount;
    const size = attr.componentSize;
    
    const TypedArrayConstructor = getTypedArray(attr.storageType);
    const bytesPerElement = TypedArrayConstructor.BYTES_PER_ELEMENT;
    
    // Create view on the buffer
    const arrayLength = count * size;
    const rawData = new TypedArrayConstructor(buffer, offset, arrayLength);
    
    let processedData: any;
    
    if (attr.needsPack && attr.packedComponents) {
      const packed = attr.packedComponents;
      const numPacked = packed.length;
      const bitSize = 1 << (8 * bytesPerElement);
      const isSigned = attr.storageType.indexOf('Int') === 0;
      const halfBit = isSigned ? 0.5 * bitSize : 0;
      const invBit = 1 / bitSize;
      
      processedData = new Float32Array(arrayLength);
      let p = 0;
      for (let f = 0; f < count; f++) {
        for (let b = 0; b < numPacked; b++) {
          const w = packed[b];
          processedData[p] = (rawData[p] + halfBit) * invBit * w.delta + w.from;
          p++;
        }
      }
    } else {
      processedData = rawData;
    }
    
    if (attrId === 'indices') {
      result['index'] = { data: processedData, size: 1 };
    } else {
      result[attrId] = { data: processedData, size: size };
    }
    
    offset += arrayLength * bytesPerElement;
  }
  
  return result;
}

// Vertex Shader
const vertexShaderSource = `
  precision highp float;
  precision highp int;

  attribute vec3 position;
  attribute vec3 normal;
  attribute vec2 uv;
  attribute float curve;

  uniform mat4 modelMatrix;
  uniform mat4 modelViewMatrix;
  uniform mat4 projectionMatrix;
  uniform mat3 normalMatrix;

  uniform mat3 normalWorldMatrix;

  varying vec3 vViewNormal;
  varying vec3 vViewPosition;
  varying vec3 vWorldNormal;
  varying vec4 vWorldPosition;
  varying float vCurve;
  varying vec2 vUv;

  void main() {
    vWorldNormal = normalize(normalWorldMatrix * normal);
    vWorldPosition = modelMatrix * vec4(position, 1.0);
    vCurve = curve;
    vUv = uv;

    vViewNormal = normalMatrix * normal;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vViewPosition = mvPosition.xyz;

    gl_Position = projectionMatrix * mvPosition;
  }
`;

// Fragment Shader (Handles double pass refraction & dispersion)
const fragmentShaderSource = `
  precision highp float;
  precision highp int;
  #define GLSLIFY 1

  #define RECIPROCAL_PI 0.3183098861837907
  #define RECIPROCAL_PI2 0.15915494309189535

  uniform vec3 cameraPosition;
  uniform mat4 projectionMatrix;
  uniform mat4 viewMatrix;

  uniform sampler2D tSpecEnv;
  uniform sampler2D tDiffEnv;
  uniform sampler2D tBox;
  uniform sampler2D tScene;
  uniform mat4 worldInverseMatrix;
  uniform vec2 uScreenSize;
  uniform float uRefractionIndex;
  uniform float uDispersion;

  uniform float uDiffuseStrength;
  uniform float uSpecularStrength;

  uniform float uReflectOffsetX;
  uniform float uLineClearRatio;

  varying vec3 vViewNormal;
  varying vec3 vViewPosition;
  varying vec3 vWorldNormal;
  varying vec4 vWorldPosition;
  varying float vCurve;
  varying vec2 vUv;

  float boxIntersection(vec3 rayOrigin, vec3 rayDirection, vec3 boxSize) {
    vec3 m = 1.0 / rayDirection;
    vec3 n = m * rayOrigin;
    vec3 k = abs(m) * boxSize;
    vec3 t2 = -n + k;
    return min(min(t2.x, t2.y), t2.z);
  }

  vec3 SRGBtoLinear(vec3 srgb) {
    return pow(srgb, vec3(2.2));
  }

  vec3 RGBMToLinear(in vec4 value) {
    float maxRange = 6.0;
    return value.xyz * value.w * maxRange;
  }

  vec3 RGBMToLinear(in sampler2D tex, in vec2 uv, in vec2 res) {
    float maxRange = 6.0;
    vec2 texel = uv * res;
    vec4 uv4 = (vec4(
      floor(texel),
      ceil(texel)
    ) + 0.5) / res.xyxy;
    vec2 fracts = fract(texel);

    vec4 v00 = texture2D(tex, uv4.xy);
    vec4 v10 = texture2D(tex, uv4.zy);
    vec4 v01 = texture2D(tex, uv4.xw);
    vec4 v11 = texture2D(tex, uv4.zw);
    return mix(
      mix(v00.xyz * v00.w, v10.xyz * v10.w, fracts.x),
      mix(v01.xyz * v01.w, v11.xyz * v11.w, fracts.x),
      fracts.y
    ) * maxRange;
  }

  vec3 linearToSRGB(vec3 color) {
    return pow(color, vec3(1.0 / 2.2));
  }

  vec2 equirectUv(in vec3 dir) {
    float u = atan(dir.z, abs(dir.x)) * RECIPROCAL_PI2 + 0.25;
    float v = asin(clamp(dir.y, -1.0, 1.0)) * RECIPROCAL_PI + 0.5;
    return vec2(u, v);
  }

  const float LN2 = 0.6931472;

  #ifdef FRONT_FACE
  vec2 getRefraction(vec3 normal, float ior) {
    vec3 refraction = refract(normalize(vWorldPosition.xyz - cameraPosition), normal, 1.0 / ior);
    vec3 rayOri = (worldInverseMatrix * vec4(vWorldPosition.xyz, 1.0)).xyz;
    vec3 rayDir = (worldInverseMatrix * vec4(vWorldPosition.xyz + refraction, 1.0)).xyz - rayOri;

    float dist = boxIntersection(rayOri, rayDir, vec3(0.5));
    vec3 intersection = vWorldPosition.xyz + refraction * dist;
    vec4 projectedIntersection = projectionMatrix * viewMatrix * vec4(intersection, 1.0);
    projectedIntersection.xy /= projectedIntersection.w;
    return projectedIntersection.xy * 0.5 + 0.5;
  }
  #endif

  void main() {
    vec3 noise3 = (texture2D(tBox, vUv).rgb - 0.5) * 2.0;

    vec3 normal = normalize(vWorldNormal);
    vec3 viewNormal = normalize(vViewNormal);

    vec2 reflectUV = equirectUv(reflect(normalize(vViewPosition + noise3 * 0.5), viewNormal));
    reflectUV.x += uReflectOffsetX;
    const float level0 = 0.0;
    reflectUV.y /= 2.0;
    reflectUV /= pow(2.0, level0);
    reflectUV.y += 1.0 - exp(-LN2 * level0);

    vec3 envReflect = RGBMToLinear(tSpecEnv, reflectUV, vec2(128.0, 64.0));
    vec3 diffuse = RGBMToLinear(tDiffEnv, equirectUv(viewNormal), vec2(512.0, 512.0)) * (0.8 + noise3 * 0.4);

    vec3 boxColor;
    boxColor = (diffuse * 0.5 * (vCurve + 0.03)) * uDiffuseStrength + (envReflect * ((vCurve * 0.4) + 0.15)) * uSpecularStrength;
    boxColor = clamp(boxColor, 0.0, 1.0);

    float nearDistanceFactor = 1.5;
    float nearOpacity = clamp(((gl_FragCoord.z / gl_FragCoord.w) / nearDistanceFactor), 0.0, 1.0);

    #ifdef FRONT_FACE
      float dispersion = uDispersion * (0.8 + dot(noise3, noise3) * 0.2);
      vec3 prevSceneColor = vec3(
        SRGBtoLinear(texture2D(tScene, getRefraction(normal, uRefractionIndex - dispersion)).rgb).r,
        SRGBtoLinear(texture2D(tScene, getRefraction(normal, uRefractionIndex)).rgb).g,
        SRGBtoLinear(texture2D(tScene, getRefraction(normal, uRefractionIndex + dispersion)).rgb).b
      );

      gl_FragColor.rgb = linearToSRGB((boxColor + (1.0 - boxColor) * prevSceneColor * 0.8) * (1.0 + uLineClearRatio * 20.0)) + uLineClearRatio * uLineClearRatio;
      gl_FragColor.a = nearOpacity;
    #else
      gl_FragColor.rgb = linearToSRGB(boxColor);
      gl_FragColor.a = nearOpacity * length(boxColor);
    #endif
  }
`;

// Simple Point-based particles (Dust System)
const particleVertexShader = `
  attribute vec3 position;
  uniform mat4 modelViewMatrix;
  uniform mat4 projectionMatrix;
  uniform float uTime;
  
  varying float vOpacity;

  // Simple pseudo-random helper
  float rand(vec2 co){
    return fract(sin(dot(co.xy ,vec2(12.9898,78.233))) * 43758.5453);
  }

  void main() {
    vec3 pos = position;
    // Drift particles slightly over time
    float uniqueOffset = rand(position.xy);
    pos.x += sin(uTime * 0.15 + uniqueOffset * 10.0) * 0.4;
    pos.y += cos(uTime * 0.2 + uniqueOffset * 8.0) * 0.4;
    pos.z += sin(uTime * 0.1 + uniqueOffset * 12.0) * 0.4;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    
    // Scale point size based on distance
    gl_PointSize = (12.0 / -mvPosition.z) * (0.6 + uniqueOffset * 0.8);
    
    // Smooth pulse opacity
    vOpacity = 0.15 + 0.35 * sin(uTime * 0.4 + uniqueOffset * 20.0);
  }
`;

const particleFragmentShader = `
  precision highp float;
  varying float vOpacity;

  void main() {
    // Make particles circular with soft edges
    vec2 circCoord = gl_PointCoord - vec2(0.5);
    if (dot(circCoord, circCoord) > 0.25) {
      discard;
    }
    float dist = length(circCoord);
    float alpha = smoothstep(0.5, 0.1, dist) * vOpacity;
    gl_FragColor = vec4(1.0, 0.99, 0.97, alpha);
  }
`;

const SHAPE_KEYS = [
  [1, 1], [1, 2], [1, 3], [1, 4],
  [2, 1], [2, 2], [2, 3], [2, 4],
  [3, 1], [3, 2], [3, 3], [3, 4],
  [4, 1], [5, 1],
  [6, 1], [6, 2], [6, 3], [6, 4], [6, 5]
];

interface WebGLBackgroundProps {
  scrollRatio: number;
}

export const WebGLBackground: React.FC<WebGLBackgroundProps> = ({ scrollRatio }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [loading, setLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    if (!canvasRef.current) return;

    let animFrameId: number;
    let renderer: Renderer;
    let gl: any;

    try {
      // 1. Initialize Renderer
      renderer = new Renderer({
        canvas: canvasRef.current,
        width: window.innerWidth,
        height: window.innerHeight,
        alpha: true,
        premultipliedAlpha: false,
        antialias: true
      });
      gl = renderer.gl;
      gl.clearColor(0.02, 0.02, 0.02, 1.0); // `#050505` - very dark background
    } catch (e) {
      console.error("WebGL failed to initialize:", e);
      setHasError(true);
      setLoading(false);
      return;
    }

    // 2. Scene Components Setup
    const camera = new Camera(gl, { fov: 45, near: 0.1, far: 20 });
    const scene = new Transform();

    // 3. Load Model and Animation buffers
    let isDestroyed = false;
    
    const loadAssets = async () => {
      try {
        const [blockRes, animRes, diffImg, specImg, boxImg] = await Promise.all([
          fetch('/assets/models/block.buf').then(res => res.arrayBuffer()),
          fetch('/assets/animation/animations.buf').then(res => res.arrayBuffer()),
          loadImage('/assets/textures/hdr-diffuse-RGBM.png'),
          loadImage('/assets/textures/hdr-specular-RGBM.png'),
          loadImage('/assets/textures/box.jpg')
        ]);

        if (isDestroyed) return;

        // Parse packed buffers
        const geomData = parseBuffer(blockRes);
        const animData = parseBuffer(animRes);

        // Max frames from the camera orientation array (divided by componentSize 4)
        const totalFrames = animData.orient.data.length / 4;
        const maxFrame = totalFrames - 1;

        // Create Environment Textures
        const diffTexture = new Texture(gl, {
          image: diffImg,
          minFilter: gl.NEAREST,
          magFilter: gl.NEAREST
        });
        const specTexture = new Texture(gl, {
          image: specImg,
          minFilter: gl.NEAREST,
          magFilter: gl.NEAREST
        });
        const boxTexture = new Texture(gl, {
          image: boxImg,
          minFilter: gl.LINEAR,
          magFilter: gl.LINEAR
        });

        // Set up the double-pass refraction render target
        let sceneTarget = new RenderTarget(gl, {
          width: window.innerWidth / 2,
          height: window.innerHeight / 2
        });

        // Shared Uniforms
        const uniforms = {
          tSpecEnv: { value: specTexture },
          tDiffEnv: { value: diffTexture },
          tBox: { value: boxTexture },
          tScene: { value: null as any },
          worldInverseMatrix: { value: new Mat4() },
          normalWorldMatrix: { value: new Mat3() },
          uScreenSize: { value: new Vec2(gl.canvas.width, gl.canvas.height) },
          cameraPosition: { value: camera.position },
          projectionMatrix: { value: camera.projectionMatrix },
          viewMatrix: { value: camera.viewMatrix },
          uRefractionIndex: { value: 1.3638 },
          uDispersion: { value: 0.0509 },
          uDiffuseStrength: { value: 0.1 },
          uSpecularStrength: { value: 2.1 },
          uReflectOffsetX: { value: 0.0 },
          uLineClearRatio: { value: 0.0 }
        };

        // Geometry setup
        const blockGeometry = new Geometry(gl, {
          position: { size: 3, data: geomData.position.data },
          normal: { size: 3, data: geomData.normal.data },
          uv: { size: 2, data: geomData.uv.data },
          curve: { size: 1, data: geomData.curve.data },
          index: { data: geomData.index.data }
        });

        // Shader programs
        const frontProgram = new Program(gl, {
          transparent: true,
          cullFace: gl.BACK,
          vertex: vertexShaderSource,
          fragment: '#define FRONT_FACE\n' + fragmentShaderSource,
          uniforms: uniforms
        });

        const backProgram = new Program(gl, {
          transparent: true,
          cullFace: gl.FRONT,
          vertex: vertexShaderSource,
          fragment: fragmentShaderSource,
          uniforms: uniforms
        });

        // Instantiate front and back meshes for all 19 pieces
        const blocks = SHAPE_KEYS.map(([shapeId, cubeId]) => {
          const id = `shape_${shapeId}_cube_${cubeId}`;
          const frontMesh = new Mesh(gl, { geometry: blockGeometry, program: frontProgram });
          const backMesh = new Mesh(gl, { geometry: blockGeometry, program: backProgram });
          
          // Connect transforms
          backMesh.position = frontMesh.position;
          backMesh.quaternion = frontMesh.quaternion;
          backMesh.scale = frontMesh.scale;

          scene.addChild(frontMesh);
          scene.addChild(backMesh);

          return {
            id,
            frontMesh,
            backMesh,
            positionData: animData[`${id}_position`].data,
            orientData: animData[`${id}_orient`].data,
            scaleData: animData[`${id}_scale`].data,
            lastScale: 1.0,
            lineClearRatio: 0.0
          };
        });

        // Setup Camera references
        const cameraAnim = {
          position: animData.position.data,
          quaternion: animData.orient.data,
          scale: animData.scale.data
        };

        // Create Dust Particles
        const particleCount = 450;
        const particlePositions = new Float32Array(particleCount * 3);
        for (let i = 0; i < particleCount * 3; i += 3) {
          // Disperse particles inside a 10x10x10 box
          particlePositions[i] = (Math.random() - 0.5) * 12;
          particlePositions[i + 1] = (Math.random() - 0.5) * 12;
          particlePositions[i + 2] = (Math.random() - 0.5) * 12 - 4; // pushed slightly away
        }

        const particleGeometry = new Geometry(gl, {
          position: { size: 3, data: particlePositions }
        });

        const particleProgram = new Program(gl, {
          transparent: true,
          depthWrite: false,
          vertex: particleVertexShader,
          fragment: particleFragmentShader,
          uniforms: {
            uTime: { value: 0 }
          }
        });

        const dustParticles = new Mesh(gl, { geometry: particleGeometry, program: particleProgram });
        scene.addChild(dustParticles);

        setLoading(false);

        // Vector/Quat caches for lerping
        const vec3A = new Vec3();
        const vec3B = new Vec3();
        const quatA = new Quat();
        const quatB = new Quat();
        const mat4Temp = new Mat4();
        const mat3Temp = new Mat3();

        const lerpTransform = (
          target: { position: Vec3; quaternion: Quat; scale: Vec3 },
          posData: Float32Array | Int16Array,
          oriData: Float32Array,
          sclData: Uint8Array | Float32Array,
          f: number,
          nf: number,
          r: number
        ) => {
          // Position
          vec3A.set(posData[3 * f], posData[3 * f + 1], posData[3 * f + 2]);
          vec3B.set(posData[3 * nf], posData[3 * nf + 1], posData[3 * nf + 2]);
          target.position.copy(vec3A).lerp(vec3B, r);

          // Quaternion
          quatA.set(oriData[4 * f], oriData[4 * f + 1], oriData[4 * f + 2], oriData[4 * f + 3]);
          quatB.set(oriData[4 * nf], oriData[4 * nf + 1], oriData[4 * nf + 2], oriData[4 * nf + 3]);
          quatA.normalize();
          quatB.normalize();
          target.quaternion.copy(quatA).slerp(quatB, r).normalize();

          // Scale (uniform)
          const sA = sclData[f];
          const sB = sclData[nf];
          const sVal = sA + (sB - sA) * r;
          target.scale.set(sVal, sVal, sVal);
        };

        // Smoothstep helper
        const smoothstep = (min: number, max: number, value: number) => {
          const x = Math.max(0, Math.min(1, (value - min) / (max - min)));
          return x * x * (3 - 2 * x);
        };

        // 4. Handle resize
        const handleResize = () => {
          if (isDestroyed) return;
          renderer.setSize(window.innerWidth, window.innerHeight);
          camera.perspective({ aspect: gl.canvas.width / gl.canvas.height });
          uniforms.uScreenSize.value.set(gl.canvas.width, gl.canvas.height);
          
          sceneTarget = new RenderTarget(gl, {
            width: window.innerWidth / 2,
            height: window.innerHeight / 2
          });
        };
        window.addEventListener('resize', handleResize);

        // Variables to handle smooth frame interpolation on scroll ratio
        let targetFrame = 0;
        let currentFrame = 0;
        let time = 0;

        // Render loop
        const render = () => {
          if (isDestroyed) return;

          // Scroll Ratio maps to frame range [0, maxFrame]
          targetFrame = scrollRatio * maxFrame;
          // Smooth interpolation for frame (creates inertial ease on scroll!)
          currentFrame += (targetFrame - currentFrame) * 0.12;

          const f = Math.max(0, Math.min(maxFrame - 1, Math.floor(currentFrame)));
          const nf = Math.max(0, Math.min(maxFrame, Math.ceil(currentFrame)));
          const r = currentFrame % 1;

          time += 0.016;
          particleProgram.uniforms.uTime.value = time;

          // Update camera transform
          lerpTransform(camera, cameraAnim.position, cameraAnim.quaternion, cameraAnim.scale, f, nf, r);
          camera.updateMatrixWorld();

          // Update each block transform
          blocks.forEach(block => {
            lerpTransform(block.frontMesh, block.positionData, block.orientData, block.scaleData, f, nf, r);
            block.frontMesh.updateMatrixWorld();

            // Handle glowing assembly/disassembly transition
            const nextScale = block.scaleData[nf];
            const scaleDiff = block.frontMesh.scale.x - nextScale;
            let targetClear = 0.0;
            
            if (scaleDiff > 0.01) {
              targetClear = 1.0; // shrinking
            } else if (scaleDiff < -0.01) {
              targetClear = 0.0; // restoring
            }
            
            // Multiply by smoothstep mapping scale size (glows when scaling down)
            block.lineClearRatio += (targetClear - block.lineClearRatio) * 0.15;
            const sizeModifier = smoothstep(1.0, 0.5, block.frontMesh.scale.x);
            block.frontMesh.program.uniforms.uLineClearRatio = { 
              value: block.lineClearRatio * sizeModifier 
            };
          });

          // -------------------------------------------------------------
          // Double-Pass Glass Refraction Rendering Pipeline
          // -------------------------------------------------------------
          
          // Pass 1: Render back faces & particles to refraction target
          // Cull Front, draw back mesh
          blocks.forEach(block => {
            block.frontMesh.visible = false;
            block.backMesh.visible = true;
          });
          
          // Draw scene to texture
          renderer.render({ scene, camera, target: sceneTarget });

          // Pass 2: Render front faces to canvas, reading back faces scene texture
          blocks.forEach(block => {
            block.frontMesh.visible = true;
            block.backMesh.visible = false;
            
            // Update matrices for local refraction math
            const normalMatrix = mat3Temp.getNormalMatrix(block.frontMesh.worldMatrix);
            block.frontMesh.program.uniforms.normalWorldMatrix = { value: normalMatrix };
            
            const invMatrix = mat4Temp.inverse(block.frontMesh.worldMatrix);
            block.frontMesh.program.uniforms.worldInverseMatrix = { value: invMatrix };
          });

          // Bind texture scene back to uniforms
          uniforms.tScene.value = sceneTarget.texture;

          // Draw front faces and background to screen canvas
          renderer.render({ scene, camera });

          animFrameId = requestAnimationFrame(render);
        };

        animFrameId = requestAnimationFrame(render);

        // Cleanup function for asset loader inside effect
        return () => {
          window.removeEventListener('resize', handleResize);
        };

      } catch (err) {
        console.error("Error loading assets or initializing 3D WebGL scene:", err);
        setHasError(true);
        setLoading(false);
      }
    };

    const cleanupResize = loadAssets();

    return () => {
      isDestroyed = true;
      cancelAnimationFrame(animFrameId);
      cleanupResize.then(fn => fn && fn());
    };
  }, [scrollRatio]);

  // Image loading helper
  const loadImage = (src: string): Promise<HTMLImageElement> => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error(`Failed to load texture image at: ${src}`));
      img.src = src;
    });
  };

  if (hasError) {
    // Fallback: static sleek background when WebGL fails or mobile device performance drops
    return (
      <div 
        id="webgl-wrapper" 
        className="fixed inset-0 z-[-1] bg-gradient-to-br from-[#101010] via-[#050505] to-[#12141c]"
      >
        {/* Abstract vector ambient glow layout fallback */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#6F879C]/5 blur-[120px] rounded-full animate-pulse pointer-events-none" />
        <div className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] bg-[#AD00FF]/3 blur-[140px] rounded-full pointer-events-none" />
      </div>
    );
  }

  return (
    <>
      <div id="webgl-wrapper" className="fixed inset-0 z-[-1] bg-[#101010] pointer-events-none" />
      <canvas 
        ref={canvasRef} 
        id="webgl-canvas"
        className={`fixed inset-0 z-[-1] w-full h-full pointer-events-none transition-opacity duration-1000 ${
          loading ? 'opacity-0' : 'opacity-100'
        }`}
      />
    </>
  );
};
