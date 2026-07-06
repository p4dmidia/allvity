import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Leaf, Shield, Heart, Users, Eye, Target, Play, Compass, Award, Activity, ArrowRight } from 'lucide-react';

const NossaHistoria: React.FC = () => {
  useEffect(() => {
    // SEO Best Practices - Update Title & Meta Description
    document.title = "Nossa História - Allvity | Um Encontro de Propósito e Inovação";
    
    const metaDesc = document.querySelector('meta[name="description"]');
    const descText = "Conheça a história da Allvity: a jornada de superação de Leandro D'Ambrosio, a união com Mari D'Ambrosio e a parceria com Cris Arcangeli para criar o melhor colágeno inteligente do mercado.";
    
    if (metaDesc) {
      metaDesc.setAttribute("content", descText);
    } else {
      const meta = document.createElement('meta');
      meta.name = "description";
      meta.content = descText;
      document.head.appendChild(meta);
    }
  }, []);

  return (
    <div className="bg-surface text-on-surface antialiased select-none overflow-x-hidden">
      
      {/* 1. HERO SECTION */}
      <section className="relative luxury-gradient pt-24 pb-28 lg:pt-36 lg:pb-40 px-gutter overflow-hidden">
        {/* Decorative background element */}
        <div className="absolute top-0 right-0 w-2/3 h-full opacity-10 pointer-events-none">
          <svg className="w-full h-full text-secondary-fixed" viewBox="0 0 400 400" fill="none">
            <circle cx="350" cy="50" r="280" stroke="currentColor" strokeWidth="2" fill="none" />
            <circle cx="350" cy="50" r="180" stroke="currentColor" strokeWidth="1" strokeDasharray="5 5" fill="none" />
          </svg>
        </div>
        
        <div className="max-w-container-max mx-auto relative z-10 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 backdrop-blur-md px-4 py-1.5 rounded-full mb-8">
            <Sparkles className="w-4 h-4 text-secondary-fixed-dim" />
            <span className="text-white/95 font-label-bold text-[11px] uppercase tracking-[0.2em]">Quem Somos</span>
          </div>
          
          <h1 className="font-display-lg text-4xl lg:text-[64px] lg:leading-[1.1] text-white mb-6 tracking-tight max-w-4xl mx-auto">
            A História da <span className="hero-title-accent bronze-text">Allvity</span>
          </h1>
          
          <p className="font-body-lg text-white/80 max-w-2xl mx-auto leading-relaxed text-lg lg:text-xl font-light">
            Um encontro de propósito, superação e inovação.
          </p>
          
          <div className="mt-8 flex justify-center gap-2 text-secondary-fixed-dim items-center">
            <Leaf className="w-5 h-5 text-secondary-fixed-dim" />
            <span className="font-label-bold uppercase tracking-widest text-xs">Beleza de Dentro para Fora</span>
          </div>
        </div>

        {/* Curved bottom separator */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none translate-y-1">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-12 text-surface fill-current">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0C26.9,8.75,57.05,18.3,88.75,25.86,160.77,43,248.8,67.24,321.39,56.44Z"></path>
          </svg>
        </div>
      </section>

      {/* 2. THE STORY / JOURNEY */}
      <section id="historia" className="py-24 px-gutter bg-surface">
        <div className="max-w-4xl mx-auto">
          
          {/* Introduction block */}
          <div className="text-center mb-20">
            <h2 className="font-headline-lg text-primary text-3xl lg:text-4xl mb-6 relative inline-block">
              Tudo começou com uma história de vida.
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-1 bg-secondary rounded-full"></span>
            </h2>
          </div>

          <div className="space-y-16 lg:space-y-24">
            
            {/* Leandro D'Ambrosio */}
            <div className="grid md:grid-cols-12 gap-8 items-start relative">
              <div className="md:col-span-1 flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-primary-fixed text-primary flex items-center justify-center font-bold text-lg shadow-md border border-primary/10">
                  1
                </div>
                <div className="w-0.5 h-full bg-outline-variant/30 min-h-[100px] hidden md:block mt-4"></div>
              </div>
              
              <div className="md:col-span-11 bg-white p-8 rounded-3xl border border-outline-variant/30 shadow-sm hover:shadow-md transition-shadow group">
                <span className="text-secondary font-label-bold uppercase text-[11px] tracking-wider block mb-2">Origem & Superação</span>
                <h3 className="font-headline-md text-2xl text-primary mb-4 group-hover:text-secondary transition-colors">A Jornada de Leandro D’Ambrosio</h3>
                <div className="font-body-md text-on-surface-variant space-y-4 leading-relaxed">
                  <p>
                    Leandro D’Ambrosio cresceu enfrentando desafios desde muito jovem. Com apenas 6 anos, viu seu pai ir embora, e ao lado de sua mãe, enfrentou as dificuldades do interior de São Paulo.
                  </p>
                  <p>
                    Aos 14 anos, saiu de casa para estudar e, aos 17, já trabalhava limpando corredores em Guarulhos enquanto sonhava alto e estudava engenharia ambiental. Mesmo enfrentando severas barreiras sociais e emocionais, ele construiu uma jornada brilhante marcada por prêmios, empreendedorismo e impacto social.
                  </p>
                </div>
              </div>
            </div>

            {/* Grupo Empire */}
            <div className="grid md:grid-cols-12 gap-8 items-start relative">
              <div className="md:col-span-1 flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-primary-fixed text-primary flex items-center justify-center font-bold text-lg shadow-md border border-primary/10">
                  2
                </div>
                <div className="w-0.5 h-full bg-outline-variant/30 min-h-[100px] hidden md:block mt-4"></div>
              </div>
              
              <div className="md:col-span-11 bg-white p-8 rounded-3xl border border-outline-variant/30 shadow-sm hover:shadow-md transition-shadow group">
                <span className="text-secondary font-label-bold uppercase text-[11px] tracking-wider block mb-2">Visão Empreendedora</span>
                <h3 className="font-headline-md text-2xl text-primary mb-4 group-hover:text-secondary transition-colors">O Grupo Empire</h3>
                <div className="font-body-md text-on-surface-variant leading-relaxed">
                  <p>
                    Ao longo dos anos, Leandro criou o Grupo Empire, uma holding inovadora que integra saúde, tecnologia, mídia, educação e projetos sociais. Seu lema sempre foi claro e inspirador: transformar sua dor em força e criar soluções acessíveis, éticas e verdadeiramente transformadoras para o maior número de pessoas.
                  </p>
                </div>
              </div>
            </div>

            {/* Mari D'Ambrosio */}
            <div className="grid md:grid-cols-12 gap-8 items-start relative">
              <div className="md:col-span-1 flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-primary-fixed text-primary flex items-center justify-center font-bold text-lg shadow-md border border-primary/10">
                  3
                </div>
                <div className="w-0.5 h-full bg-outline-variant/30 min-h-[100px] hidden md:block mt-4"></div>
              </div>
              
              <div className="md:col-span-11 bg-white p-8 rounded-3xl border border-outline-variant/30 shadow-sm hover:shadow-md transition-shadow group">
                <span className="text-secondary font-label-bold uppercase text-[11px] tracking-wider block mb-2">Sinergia Familiar</span>
                <h3 className="font-headline-md text-2xl text-primary mb-4 group-hover:text-secondary transition-colors">A União com Mari D’Ambrosio</h3>
                <div className="font-body-md text-on-surface-variant space-y-4 leading-relaxed">
                  <p>
                    Mas essa história ganhou um novo e brilhante capítulo com a união com sua irmã, Mari D’Ambrosio, uma mulher forte, determinada e profundamente apaixonada por saúde, autocuidado e bem-estar.
                  </p>
                  <p>
                    Juntos, eles perceberam a importância do autocuidado e da beleza de dentro para fora, identificando no mercado a necessidade de um colágeno completo, inteligente e verdadeiro — que entregasse muito mais do que apenas resultados estéticos, mas que promovesse qualidade de vida, vitalidade celular, energia e autoestima.
                  </p>
                </div>
              </div>
            </div>

            {/* Cris Arcangeli */}
            <div className="grid md:grid-cols-12 gap-8 items-start relative">
              <div className="md:col-span-1 flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-primary-fixed text-primary flex items-center justify-center font-bold text-lg shadow-md border border-primary/10">
                  4
                </div>
                <div className="w-0.5 h-full bg-outline-variant/30 min-h-[100px] hidden md:block mt-4"></div>
              </div>
              
              <div className="md:col-span-11 bg-white p-8 rounded-3xl border border-outline-variant/30 shadow-sm hover:shadow-md transition-shadow group">
                <span className="text-secondary font-label-bold uppercase text-[11px] tracking-wider block mb-2">Pioneirismo & Aliança</span>
                <h3 className="font-headline-md text-2xl text-primary mb-4 group-hover:text-secondary transition-colors">O Encontro com Cris Arcangeli</h3>
                <div className="font-body-md text-on-surface-variant space-y-4 leading-relaxed">
                  <p>
                    Foi então que o destino trouxe para essa trajetória uma das maiores e mais influentes empreendedoras do Brasil: Cris Arcangeli, a grande referência em inovação, saúde, beleza e protagonismo feminino no país.
                  </p>
                  <p>
                    O encontro entre os irmãos D’Ambrosio e Cris foi muito além de uma simples parceria de negócios — foi um genuíno encontro de propósitos. Alinhando visão de futuro, ética profissional e a paixão por criar soluções que causem impacto real na vida das pessoas, eles decidiram unir suas forças.
                  </p>
                </div>
              </div>
            </div>

            {/* The Birth of Allvity */}
            <div className="grid md:grid-cols-12 gap-8 items-start">
              <div className="md:col-span-1 flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-secondary text-white flex items-center justify-center font-bold text-lg shadow-md">
                  ✓
                </div>
              </div>
              
              <div className="md:col-span-11 bg-primary text-on-primary p-8 md:p-10 rounded-3xl shadow-xl border border-white/10 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-xl pointer-events-none"></div>
                <span className="text-secondary-fixed-dim font-label-bold uppercase text-[11px] tracking-widest block mb-2">O Nascimento</span>
                <h3 className="font-headline-md text-3xl bronze-text mb-6">Nasce o ALLVITY</h3>
                
                <div className="font-body-md text-white/80 space-y-6 leading-relaxed">
                  <p className="text-lg font-light leading-relaxed">
                    Com histórias inspiradoras de superação, coragem e visão de futuro, nasceu o ALLVITY:
                  </p>
                  <p>
                    Um suplemento de colágeno premium enriquecido com vitaminas essenciais, desenvolvido com a melhor biotecnologia disponível no mercado. Pensado estrategicamente para mulheres e homens a partir dos 25 anos que desejam viver com mais vitalidade, saúde plena, firmeza de pele e brilho nos olhos.
                  </p>
                  <p>
                    Muito mais que um produto, o ALLVITY é uma marca com alma, que carrega em cada dose uma história de verdade, empreendedorismo ético e amor ao próximo. É a união ideal de quem acredita na beleza real, na longevidade ativa e no poder ilimitado de se reinventar.
                  </p>
                </div>

                <div className="mt-8 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <p className="font-label-bold uppercase tracking-wider text-secondary-fixed-dim text-xs">
                    "Por trás de um produto... existe propósito."
                  </p>
                  <Link 
                    to="/shop" 
                    className="inline-flex items-center gap-2 bg-white text-primary px-6 py-3 rounded-full font-label-bold text-[12px] uppercase tracking-wider hover:bg-secondary-fixed transition-colors active:scale-95"
                    id="btn-allvity-shop-direct"
                  >
                    Conhecer Produtos <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 3. MISSÃO, VISÃO E VALORES */}
      <section className="py-24 px-gutter bg-surface-container-low border-y border-outline-variant/30">
        <div className="max-w-container-max mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-secondary font-label-bold uppercase tracking-widest block">Diretrizes Estratégicas</span>
            <h2 className="font-headline-lg text-primary text-3xl lg:text-4xl">Nossos Pilares Fundamentais</h2>
            <p className="font-body-md text-on-surface-variant opacity-80">
              Nossa conduta, aspirações e a força motriz que nos guia diariamente para construir um amanhã com mais bem-estar.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            
            {/* Mission Card */}
            <div className="bg-white p-8 md:p-12 rounded-[2rem] border border-outline-variant/30 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
              <div className="space-y-6">
                <div className="w-14 h-14 rounded-2xl bg-secondary-fixed flex items-center justify-center text-secondary shadow-inner">
                  <Target className="w-7 h-7" />
                </div>
                <h3 className="font-headline-md text-2xl text-primary">MISSÃO</h3>
                <p className="font-body-md text-on-surface-variant leading-relaxed">
                  Oferecer o melhor colágeno com vitaminas essenciais para promover saúde, beleza e longevidade, conectando ciência, inovação e propósito. Queremos transformar vidas, elevando a autoestima e o bem-estar de mulheres e homens acima dos 25 anos, com um produto de qualidade superior, acessível e com impacto social e ambiental positivo.
                </p>
              </div>
            </div>

            {/* Vision Card */}
            <div className="bg-white p-8 md:p-12 rounded-[2rem] border border-outline-variant/30 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
              <div className="space-y-6">
                <div className="w-14 h-14 rounded-2xl bg-primary-fixed flex items-center justify-center text-primary shadow-inner">
                  <Eye className="w-7 h-7" />
                </div>
                <h3 className="font-headline-md text-2xl text-primary">VISÃO</h3>
                <p className="font-body-md text-on-surface-variant leading-relaxed">
                  Ser a marca de referência em colágeno e suplementação inteligente no Brasil e no mundo, reconhecida por unir tecnologia, empreendedorismo e histórias reais de superação, impactando milhões de pessoas com saúde, empoderamento e estilo de vida ativo e longevo.
                </p>
              </div>
            </div>

          </div>

          {/* Values Grid */}
          <div className="space-y-8">
            <h3 className="font-headline-md text-2xl text-primary text-center uppercase tracking-wider mb-8">Nossos Valores</h3>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              
              {/* Valor 1 */}
              <div className="bg-white/80 p-6 rounded-2xl border border-outline-variant/20 hover:border-secondary/30 transition-all flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-orange-50 text-secondary flex items-center justify-center">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-headline-md text-base text-primary mb-1">Inovação com Propósito</h4>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    Criamos soluções de saúde com impacto positivo e histórias reais por trás de cada produto desenvolvido.
                  </p>
                </div>
              </div>

              {/* Valor 2 */}
              <div className="bg-white/80 p-6 rounded-2xl border border-outline-variant/20 hover:border-secondary/30 transition-all flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-headline-md text-base text-primary mb-1">Confiança e Qualidade</h4>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    Utilizamos os melhores ingredientes e tecnologia de ponta para garantir eficácia total e segurança absoluta.
                  </p>
                </div>
              </div>

              {/* Valor 3 */}
              <div className="bg-white/80 p-6 rounded-2xl border border-outline-variant/20 hover:border-secondary/30 transition-all flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-red-50 text-red-500 flex items-center justify-center">
                  <Heart className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-headline-md text-base text-primary mb-1">Beleza de Dentro para Fora</h4>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    Acreditamos que o verdadeiro cuidado começa no interior, refletindo-se diretamente na pele, unhas, cabelos e na mente.
                  </p>
                </div>
              </div>

              {/* Valor 4 */}
              <div className="bg-white/80 p-6 rounded-2xl border border-outline-variant/20 hover:border-secondary/30 transition-all flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-green-50 text-green-600 flex items-center justify-center">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-headline-md text-base text-primary mb-1">Empreendedorismo Sustentável</h4>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    Incentivamos parcerias com propósito genuíno, inclusão, geração de renda e valorização contínua de cada revendedor.
                  </p>
                </div>
              </div>

              {/* Valor 5 */}
              <div className="bg-white/80 p-6 rounded-2xl border border-outline-variant/20 hover:border-secondary/30 transition-all flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                  <Compass className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-headline-md text-base text-primary mb-1">Transparência e Ética</h4>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    Agimos com máxima responsabilidade, lisura e respeito mútuo em todas as nossas relações e parcerias.
                  </p>
                </div>
              </div>

              {/* Valor 6 */}
              <div className="bg-white/80 p-6 rounded-2xl border border-outline-variant/20 hover:border-secondary/30 transition-all flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center">
                  <Activity className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-headline-md text-base text-primary mb-1">Saúde e Bem-estar</h4>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    Nosso foco inabalável é transformar a rotina das pessoas com soluções práticas, eficientes e cientificamente embasadas.
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* 4. PRESENTATION VIDEO SECTION */}
      <section className="py-24 px-gutter bg-surface">
        <div className="max-w-container-max mx-auto text-center">
          
          <div className="max-w-2xl mx-auto mb-12 space-y-4">
            <span className="text-secondary font-label-bold uppercase tracking-widest block">Apresentação Oficial</span>
            <h2 className="font-headline-lg text-primary text-3xl lg:text-4xl">Conheça Mais Sobre a Nossa História</h2>
            <p className="font-body-md text-on-surface-variant opacity-80">
              Assista ao vídeo e veja como unimos paixão por saúde, empreendedorismo e ciência para criar a Allvity.
            </p>
          </div>

          {/* Immersive Video Block */}
          <div className="max-w-3xl mx-auto">
            <div className="relative rounded-[2rem] overflow-hidden shadow-2xl border border-outline-variant/30 bg-primary min-h-[300px] md:min-h-[450px] flex items-center justify-center group cursor-pointer">
              {/* Mock Thumbnail Image using CSS colors and blur elements */}
              <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/assets/cris_home.jpg')" }}>
                {/* Dark overlay with purple hue */}
                <div className="absolute inset-0 bg-primary/45 group-hover:bg-primary/35 transition-colors duration-500"></div>
                {/* Light particles effects */}
                <div className="absolute top-1/4 left-1/4 w-48 h-48 bg-secondary-fixed/20 rounded-full filter blur-2xl animate-pulse"></div>
                <div className="absolute bottom-1/4 right-1/4 w-36 h-36 bg-primary-fixed/20 rounded-full filter blur-2xl animate-pulse"></div>
              </div>

              {/* Play Button Overlay */}
              <div className="relative z-10 flex flex-col items-center gap-4">
                <button 
                  id="btn-play-presentation-video" 
                  aria-label="Play Presentation Video"
                  className="w-20 h-20 rounded-full bg-white text-primary flex items-center justify-center shadow-2xl group-hover:scale-110 group-hover:bg-secondary-fixed group-hover:text-primary transition-all duration-300 active:scale-95"
                >
                  <Play className="w-8 h-8 fill-current ml-1" />
                </button>
                <span className="bg-primary/80 backdrop-blur-sm text-white text-[10px] font-label-bold uppercase tracking-widest px-4 py-2 rounded-full border border-white/10 group-hover:bg-primary transition-colors">
                  Assista ao vídeo (4:12)
                </span>
              </div>

              {/* Video Bottom Label */}
              <div className="absolute bottom-6 left-6 right-6 text-left z-10 hidden sm:block">
                <h4 className="text-white font-headline-md text-lg font-bold mb-1 drop-shadow-md">Por Trás da Marca Allvity</h4>
                <p className="text-white/70 text-xs font-light drop-shadow-sm">A união dos irmãos D’Ambrosio e Cris Arcangeli.</p>
              </div>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};

export default NossaHistoria;
