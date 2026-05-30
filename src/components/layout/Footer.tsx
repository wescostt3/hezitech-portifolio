import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="relative z-10 w-full bg-transparent text-[#6F879C] border-t border-[#6F879C]/10 px-6 py-12 md:px-12 md:py-16">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between space-y-6 md:space-y-0">
        
        {/* Email & Socials */}
        <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-8">
          <a 
            href="mailto:hello@vividand.co" 
            className="text-[1.8rem] md:text-[2.1rem] text-primary hover:text-[#6F879C] transition-colors duration-300 font-poppins"
          >
            hello@vividand.co
          </a>
          <a 
            href="https://www.linkedin.com/company/vivid-and-co" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-[1.6rem] hover:text-primary transition-colors duration-300"
          >
            LinkedIn
          </a>
        </div>

        {/* Legal & Copyright */}
        <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-6 text-[1.4rem]">
          <a href="#privacy" className="hover:text-primary transition-colors duration-300 underline">
            Termos de Uso
          </a>
          <a href="#terms" className="hover:text-primary transition-colors duration-300 underline">
            Política de Privacidade
          </a>
          <p className="text-[1.2rem] text-[#6F879C]/60 sm:border-l sm:border-[#6F879C]/20 sm:pl-6">
            © {new Date().getFullYear()} Vivid Group Holdings, Inc. Todos os direitos reservados.
          </p>
        </div>

      </div>
    </footer>
  );
};
