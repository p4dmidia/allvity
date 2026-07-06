import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight, DollarSign, BarChart2, ShieldCheck, Zap, Heart } from 'lucide-react';

const AfiliadosLanding: React.FC = () => {
  return (
    <div className="bg-white text-slate-800 font-sans select-none selection:bg-[#543E98]/20">
      
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 overflow-hidden bg-gradient-to-b from-slate-50 via-white to-white">
        <div className="absolute inset-0 -z-10 opacity-30">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#543E98]/10 rounded-full blur-[100px]"></div>
          <div className="absolute bottom-0 left-0 w-[350px] h-[350px] bg-[#C5A85A]/5 rounded-full blur-[90px]"></div>
        </div>

        <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#543E98]/10 text-[#543E98] rounded-full text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-[#C5A85A]" />
              <span>Empreenda Conosco</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-[48px] font-black text-slate-900 leading-[1.15] tracking-tight">
              Indique o melhor colágeno do Brasil e <span className="text-[#543E98]">lucre com indicações</span> recorrentes.
            </h1>
            
            <p className="text-slate-600 text-sm md:text-base font-medium leading-relaxed max-w-xl">
              O Programa de Afiliados Allvity é a forma mais simples e segura de construir uma fonte de renda extra. Indique o Colágeno Allvity ou a assinatura do Clube Allvity+ e ganhe 10% de comissão direta no primeiro nível.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-bold text-slate-700 pt-2">
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-[#543E98]/10 text-[#543E98] flex items-center justify-center text-[10px]">✓</span>
                <span>Comissão de 10% de nível único</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-[#C5A85A]/10 text-[#C5A85A] flex items-center justify-center text-[10px]">✓</span>
                <span>Painel de controle em tempo real</span>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-4 pt-4">
              <Link 
                to="/register?type=affiliate" 
                className="bg-[#543E98] hover:bg-[#372D54] text-white font-black text-xs px-8 py-4 rounded-xl shadow-lg shadow-[#543E98]/15 hover:shadow-xl transition-all transform hover:-translate-y-0.5 text-center uppercase tracking-wider"
              >
                QUERO ME CADASTRAR AGORA
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[450px] aspect-square rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white">
              <img 
                src="/assets/clube_allvity.png" 
                alt="Afiliados Allvity" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Pillars Section */}
      <section className="bg-slate-50 py-20 border-y border-slate-100">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
            <h2 className="text-3xl font-black text-slate-900 leading-tight">
              Por que ser um Afiliado Allvity?
            </h2>
            <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">
              Vantagens exclusivas do nosso modelo de indicações
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {/* Box 1 */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100/50 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#543E98]/10 text-[#543E98] flex items-center justify-center">
                <DollarSign className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-black text-slate-900">Renda Recorrente</h3>
              <p className="text-slate-500 text-xs font-semibold leading-relaxed">
                Você recebe comissões automáticas todos os meses enquanto os clientes indicados mantiverem a assinatura ativa.
              </p>
            </div>

            {/* Box 2 */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100/50 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#C5A85A]/10 text-[#C5A85A] flex items-center justify-center">
                <BarChart2 className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-black text-slate-900">Painel Completo</h3>
              <p className="text-slate-500 text-xs font-semibold leading-relaxed">
                Acompanhe em tempo real suas vendas, cliques no link de indicação, taxa de conversão e extrato financeiro.
              </p>
            </div>

            {/* Box 3 */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100/50 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#543E98]/10 text-[#543E98] flex items-center justify-center">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-black text-slate-900">Sem Estoque</h3>
              <p className="text-slate-500 text-xs font-semibold leading-relaxed">
                Nós cuidamos da fabricação, da logística, das entregas e do faturamento. Sua única tarefa é compartilhar o seu link.
              </p>
            </div>

            {/* Box 4 */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100/50 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#C5A85A]/10 text-[#C5A85A] flex items-center justify-center">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-black text-slate-900">Materiais Gratuitos</h3>
              <p className="text-slate-500 text-xs font-semibold leading-relaxed">
                Tenha acesso imediato a banners para redes sociais, criativos em vídeo e textos de copy validados para alavancar suas indicações.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="py-20 bg-white">
        <div className="max-w-[1000px] mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
            <h2 className="text-3xl font-black text-slate-900 leading-tight">
              Como funciona o programa?
            </h2>
            <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">
              Passo a passo simples para começar a faturar
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12 relative">
            {/* Step 1 */}
            <div className="text-center space-y-4 relative z-10">
              <div className="w-14 h-14 bg-[#543E98] text-[#C5A85A] rounded-[1.5rem] flex items-center justify-center font-black text-lg mx-auto shadow-md">
                1
              </div>
              <h3 className="text-lg font-black text-slate-900">Cadastre-se grátis</h3>
              <p className="text-slate-500 text-xs font-semibold leading-relaxed">
                Crie sua conta de afiliado em menos de 2 minutos. O cadastro é gratuito e você já recebe seu link exclusivo de indicação.
              </p>
            </div>

            {/* Step 2 */}
            <div className="text-center space-y-4 relative z-10">
              <div className="w-14 h-14 bg-[#543E98] text-[#C5A85A] rounded-[1.5rem] flex items-center justify-center font-black text-lg mx-auto shadow-md">
                2
              </div>
              <h3 className="text-lg font-black text-slate-900">Divulgue seu link</h3>
              <p className="text-slate-500 text-xs font-semibold leading-relaxed">
                Compartilhe nas redes sociais, WhatsApp, blog ou e-mail. Utilize nossos materiais de apoio para atrair e converter clientes.
              </p>
            </div>

            {/* Step 3 */}
            <div className="text-center space-y-4 relative z-10">
              <div className="w-14 h-14 bg-[#543E98] text-[#C5A85A] rounded-[1.5rem] flex items-center justify-center font-black text-lg mx-auto shadow-md">
                3
              </div>
              <h3 className="text-lg font-black text-slate-900">Receba suas comissões</h3>
              <p className="text-slate-500 text-xs font-semibold leading-relaxed">
                Receba 10% de comissão direta no primeiro nível de todas as vendas e assinaturas geradas. O pagamento é depositado direto na sua carteira.
              </p>
            </div>
          </div>
        </div>
      </section>
      
    </div>
  );
};

export default AfiliadosLanding;
