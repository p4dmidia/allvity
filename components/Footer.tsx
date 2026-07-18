import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-primary text-on-primary pt-24 pb-12 px-gutter border-t border-white/5">
      <div className="max-w-container-max mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-16 mb-20">
          <div className="lg:col-span-1">
            <div className="mb-8">
              <Link to="/" className="inline-block">
                <span className="font-['Manrope'] font-black text-2xl tracking-[0.25em] text-white uppercase">ALLVITY</span>
              </Link>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-8">
              Elevando o padrão da longevidade humana através da biotecnologia e curadoria científica.
            </p>
            <div className="flex gap-4">
              <a 
                href="https://allvity.com.br" 
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label="Website"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-secondary hover:border-secondary transition-all"
              >
                <span className="material-symbols-outlined text-sm">public</span>
              </a>
              <a 
                href="https://instagram.com/allvity" 
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label="Instagram"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-secondary hover:border-secondary transition-all"
              >
                <span className="material-symbols-outlined text-sm">share</span>
              </a>
              <a 
                href="mailto:atendimento@allvity.com.br" 
                aria-label="Email"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-secondary hover:border-secondary transition-all"
              >
                <span className="material-symbols-outlined text-sm">mail</span>
              </a>
            </div>
          </div>
          
          <div className="lg:col-span-3 grid grid-cols-2 md:grid-cols-3 gap-8">
            <div>
              <h6 className="font-label-bold uppercase text-[11px] tracking-widest mb-6 text-secondary">A Empresa</h6>
              <ul className="space-y-4">
                <li><Link className="text-white/60 hover:text-white transition-colors text-sm" to="/nossa-historia">História</Link></li>
                <li><a className="text-white/60 hover:text-white transition-colors text-sm" href="/#clinicas">Clínicas</a></li>
                <li><Link className="text-white/60 hover:text-white transition-colors text-sm" to="/seja-um-revendedor">Seja um Revendedor</Link></li>
                <li><Link className="text-white/60 hover:text-white transition-colors text-sm" to="/programa-de-afiliados">Afiliados & Influencer</Link></li>
              </ul>
            </div>
            <div>
              <h6 className="font-label-bold uppercase text-[11px] tracking-widest mb-6 text-secondary">Membros</h6>
              <ul className="space-y-4">
                <li><Link className="text-white/60 hover:text-white transition-colors text-sm" to="/login">Minha Conta</Link></li>
                <li><a className="text-white/60 hover:text-white transition-colors text-sm" href="/#clube">Clube de Assinatura</a></li>
                <li><Link className="text-white/60 hover:text-white transition-colors text-sm" to="/login">Protocolos</Link></li>
                <li><a className="text-white/60 hover:text-white transition-colors text-sm" href="/#faq">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h6 className="font-label-bold uppercase text-[11px] tracking-widest mb-6 text-secondary">Legal</h6>
              <ul className="space-y-4">
                <li><a className="text-white/60 hover:text-white transition-colors text-sm" href="#">Termos de Uso</a></li>
                <li><a className="text-white/60 hover:text-white transition-colors text-sm" href="#">Privacidade</a></li>
                <li><a className="text-white/60 hover:text-white transition-colors text-sm" href="mailto:atendimento@allvity.com.br">Atendimento</a></li>
              </ul>
            </div>
          </div>
        </div>
        
        {/* Security and Payment Badges */}
        <div className="pt-8 pb-4 border-t border-white/10 flex flex-col lg:flex-row justify-between items-center gap-8">
          {/* Payment Methods */}
          <div className="flex flex-col items-center lg:items-start gap-3">
            <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Meios de Pagamento</span>
            <div className="bg-white/5 p-3 rounded-2xl border border-white/10 flex items-center justify-center max-w-[320px]">
              <img src="/assets/badge_pagamentos.jpg" alt="Meios de Pagamento" className="max-h-8 object-contain" />
            </div>
          </div>
          
          {/* Security Certifications */}
          <div className="flex flex-col items-center lg:items-end gap-3">
            <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Segurança</span>
            <div className="flex flex-wrap gap-4 items-center justify-center">
              <div className="bg-white/5 p-2 rounded-2xl border border-white/10 flex items-center justify-center h-14 w-28">
                <img src="/assets/badge_compra_segura.jpg" alt="Compra Segura" className="max-h-10 object-contain" />
              </div>
              <div className="bg-white/5 p-2 rounded-2xl border border-white/10 flex items-center justify-center h-14 w-28">
                <img src="/assets/badge_site_seguro.jpg" alt="Site Seguro SSL" className="max-h-10 object-contain" />
              </div>
              <div className="bg-white/5 p-2 rounded-2xl border border-white/10 flex items-center justify-center h-14 w-28">
                <img src="/assets/badge_norton.jpg" alt="Norton Secured" className="max-h-10 object-contain animate-pulse" />
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-white/30 uppercase tracking-[0.2em]">
          <p>© 2026 Allvity+. Tecnologia e Beleza de dentro para fora.</p>
          <p>CNPJ: 00.000.000/0001-00</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
