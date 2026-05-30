import React, { useState } from 'react';
import { useCursor } from '../../context/CursorContext';
import { content } from '../../data/content';

export const Careers: React.FC = () => {
  const { setCursorType } = useCursor();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Geral',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    // Simulate submission
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: 'Geral', message: '' });
    }, 4000);
  };

  return (
    <section 
      id="careers-section"
      className="relative w-full py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto z-10"
      onMouseEnter={() => setCursorType('default')}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-16 w-full items-start">
        
        {/* Left Column: Info & Careers */}
        <div className="lg:col-span-6 space-y-12">
          <div>
            <h2 className="text-clamp-heading font-normal leading-[1.02] tracking-tighter text-primary select-none mb-6">
              {content.careers.title}
            </h2>
            <p className="text-clamp-body text-secondary leading-relaxed font-sans max-w-[500px]">
              {content.careers.inactiveText}
            </p>
          </div>

          {/* E-mail Contact */}
          <div className="pt-6">
            <span className="text-[1.3rem] uppercase font-poppins font-bold tracking-wider text-[#6F879C]/60 block mb-2 select-none">
              Entre em Contato
            </span>
            <a 
              href="mailto:parcerias@vividand.co" 
              className="text-[2.2rem] md:text-[2.8rem] font-light text-primary hover:text-[#6F879C] transition-colors duration-300 border-b border-secondary/20 pb-1"
              onMouseEnter={() => setCursorType('view')}
              onMouseLeave={() => setCursorType('default')}
            >
              hello@vividand.co
            </a>
          </div>

          {/* Office / Locations */}
          <div className="grid grid-cols-2 gap-8 pt-6">
            <div>
              <span className="text-[1.3rem] uppercase font-poppins font-bold tracking-wider text-[#6F879C]/60 block mb-2 select-none">
                Nova York
              </span>
              <p className="text-[1.5rem] text-[#6F879C] font-sans leading-relaxed">
                401 Broadway, Suite 1001<br />
                Nova York, NY 10013<br />
                <span className="text-[1.2rem] opacity-50 block mt-1">40.7182° N, 74.0016° W</span>
              </p>
            </div>
            <div>
              <span className="text-[1.3rem] uppercase font-poppins font-bold tracking-wider text-[#6F879C]/60 block mb-2 select-none">
                Los Angeles
              </span>
              <p className="text-[1.5rem] text-[#6F879C] font-sans leading-relaxed">
                8560 Sunset Blvd, Penthouse<br />
                West Hollywood, CA 90069<br />
                <span className="text-[1.2rem] opacity-50 block mt-1">34.0910° N, 118.3790° W</span>
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Contact & Application Form */}
        <div className="lg:col-span-6 bg-[#161616] border border-secondary/10 rounded-xl p-8 md:p-12 relative overflow-hidden">
          {/* Subtle gradient glow in top corner */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-3xl pointer-events-none rounded-full" />
          
          <h3 className="text-[2.2rem] font-medium text-primary tracking-tight mb-8 select-none">
            Inicie uma conversa
          </h3>

          {submitted ? (
            <div className="min-h-[300px] flex flex-col justify-center items-center text-center space-y-4 animate-fade-in">
              <div className="w-12 h-12 rounded-full border-2 border-primary/20 border-t-primary animate-spin mb-4" />
              <h4 className="text-[1.8rem] font-medium text-primary">Mensagem enviada com sucesso!</h4>
              <p className="text-[1.4rem] text-secondary font-sans max-w-[300px]">
                Agradecemos o contato. Nossa equipe retornará seu e-mail em até 24 horas.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div className="flex flex-col space-y-2">
                <label htmlFor="name" className="text-[1.3rem] font-poppins uppercase tracking-wider text-[#6F879C] select-none">
                  Nome Completo
                </label>
                <input 
                  type="text" 
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-background/50 border border-secondary/15 rounded-md px-4 py-3 text-[1.5rem] text-primary focus:outline-none focus:border-primary/40 transition-colors"
                  placeholder="Seu nome"
                />
              </div>

              {/* Email */}
              <div className="flex flex-col space-y-2">
                <label htmlFor="email" className="text-[1.3rem] font-poppins uppercase tracking-wider text-[#6F879C] select-none">
                  E-mail
                </label>
                <input 
                  type="email" 
                  id="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full bg-background/50 border border-secondary/15 rounded-md px-4 py-3 text-[1.5rem] text-primary focus:outline-none focus:border-primary/40 transition-colors"
                  placeholder="exemplo@dominio.com"
                />
              </div>

              {/* Subject Dropdown */}
              <div className="flex flex-col space-y-2">
                <label htmlFor="subject" className="text-[1.3rem] font-poppins uppercase tracking-wider text-[#6F879C] select-none">
                  Assunto
                </label>
                <select 
                  id="subject"
                  value={formData.subject}
                  onChange={(e) => setFormData({...formData, subject: e.target.value})}
                  className="w-full bg-background/50 border border-secondary/15 rounded-md px-4 py-3 text-[1.5rem] text-primary focus:outline-none focus:border-primary/40 transition-colors appearance-none cursor-pointer"
                >
                  <option value="Geral" className="bg-[#161616]">Inquérito Geral</option>
                  <option value="Carreiras" className="bg-[#161616]">Quero me juntar ao Time</option>
                  <option value="Estrategia" className="bg-[#161616]">Consultoria / Estratégia</option>
                  <option value="Outro" className="bg-[#161616]">Outros Assuntos</option>
                </select>
              </div>

              {/* Message */}
              <div className="flex flex-col space-y-2">
                <label htmlFor="message" className="text-[1.3rem] font-poppins uppercase tracking-wider text-[#6F879C] select-none">
                  Mensagem
                </label>
                <textarea 
                  id="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full bg-background/50 border border-secondary/15 rounded-md px-4 py-3 text-[1.5rem] text-primary focus:outline-none focus:border-primary/40 transition-colors resize-none"
                  placeholder="Como podemos ajudar?"
                />
              </div>

              {/* Submit Button */}
              <button 
                type="submit"
                className="w-full bg-primary hover:bg-[#FFFDF9]/90 text-background font-poppins font-bold uppercase tracking-wider text-[1.3rem] py-4 rounded-md transition-all duration-300 flex items-center justify-center space-x-2"
                onMouseEnter={() => setCursorType('view')}
                onMouseLeave={() => setCursorType('default')}
              >
                <span>Enviar Mensagem</span>
                <span className="text-[1.6rem] leading-none">→</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
