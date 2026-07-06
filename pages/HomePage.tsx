import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../components/CartContext';
import toast from 'react-hot-toast';
import { supabase } from '../lib/supabase';
import { ORGANIZATION_ID } from '../lib/config';

const HomePage: React.FC = () => {
    const navigate = useNavigate();
    const { addToCart, setIsCartOpen } = useCart();
    const [activeFaq, setActiveFaq] = useState<number | null>(null);
    const [productsList, setProductsList] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const { data, error } = await supabase
                    .from('products')
                    .select('*, product_categories(name)')
                    .eq('organization_id', ORGANIZATION_ID)
                    .eq('is_active', true)
                    .order('created_at', { ascending: false });

                if (error) throw error;

                const formatted = (data || []).map((p: any) => {
                    const isSubscription = p.product_categories?.name === 'Planos' || p.product_categories?.name === 'Assinaturas' || p.variations?.plan_type !== undefined;
                    
                    const defaultBenefits = isSubscription 
                        ? [
                            'Envio mensal automático garantido',
                            'Frete grátis para todo o Brasil',
                            'Descontos especiais para membros',
                            'Acesso gratuito ao Programa de Afiliados VIP'
                          ]
                        : [
                            'Firmeza e elasticidade da pele',
                            'Brilho e fortalecimento do cabelo',
                            'Fortalecimento de unhas e articulações',
                            'Fórmula pura com alta absorção'
                          ];

                    return {
                        id: p.id,
                        name: p.name,
                        price: p.price,
                        image: (p.image_url || p.image || '').split(',')[0].trim() || (isSubscription ? '/assets/clube_allvity.png' : '/assets/colageno_allvity.png'),
                        category: p.product_categories?.name || (isSubscription ? 'Assinaturas' : 'Suplementos'),
                        description: p.description || 'Mais um produto de alta qualidade desenvolvido com curadoria científica de ponta.',
                        stock_quantity: p.stock_quantity || 999,
                        isSubscription,
                        benefits: p.benefits || defaultBenefits
                    };
                });
                setProductsList(formatted);
            } catch (err) {
                console.error('Error fetching home page products:', err);
            } finally {
                setIsLoading(false);
            }
        };
        fetchProducts();
    }, []);

    const handleBuyProduct = (prodId: string, prodName: string) => {
        const product = productsList.find(p => p.id === prodId);
        if (product) {
            addToCart(product);
            setIsCartOpen(true);
            toast.success(`${prodName} adicionado ao carrinho!`, { icon: '🛒' });
        }
    };

    const faqs = [
        {
            q: "Como funciona o Clube de Assinatura?",
            a: "O Clube Allvity+ é um ecossistema de benefícios mensais onde você paga uma mensalidade fixa de R$ 149,90 e recebe seu colágeno Allvity automaticamente todo mês em casa com frete grátis, além de acesso VIP ao programa de indicações."
        },
        {
            q: "Posso cancelar minha assinatura a qualquer momento?",
            a: "Sim, absolutamente sem burocracia. Você pode pausar ou cancelar sua assinatura direto pela sua Área do Cliente ou entrando em contato com nosso WhatsApp de suporte até 5 dias antes da sua próxima cobrança."
        },
        {
            q: "Os produtos são vendidos sem a assinatura?",
            a: "Sim, você pode comprar o Colágeno Allvity de forma avulsa por R$ 199,90 para experimentar, mas os membros do clube Allvity+ possuem desconto fixo de R$ 50,00 por pote e frete grátis garantido."
        },
        {
            q: "Quais os ingredientes da fórmula do Colágeno?",
            a: "Nossa fórmula premium contém Colágeno Hidrolisado Tipo 1 de altíssima absorção, Ácido Hialurônico, Vitaminas A, C, D e E, além de Biotina e Zinco. É livre de glúten e sem adição de açúcares."
        }
    ];

    const toggleFaq = (idx: number) => {
        setActiveFaq(activeFaq === idx ? null : idx);
    };

    return (
        <div className="bg-surface text-on-surface antialiased select-none overflow-x-hidden">
            
            {/* 1. IMMERSIVE HERO SECTION */}
            <section className="relative luxury-gradient pt-16 pb-24 lg:pt-32 lg:pb-32 px-gutter overflow-hidden">
                <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
                    <svg className="w-full h-full text-secondary-fixed" viewBox="0 0 400 400">
                        <circle cx="400" cy="0" fill="currentColor" fillOpacity="0.2" r="300"></circle>
                    </svg>
                </div>
                
                <div className="max-w-container-max mx-auto grid lg:grid-cols-2 items-center gap-16 relative z-10">
                    <div className="text-left">
                        <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 backdrop-blur-md px-4 py-1.5 rounded-full mb-8">
                            <span className="w-2 h-2 rounded-full bg-[#fcb797] animate-pulse"></span>
                            <span className="text-white/90 font-label-bold text-[12px] uppercase tracking-[0.2em]">Curadoria Cris Arcangeli</span>
                        </div>
                        
                        <h1 className="font-display-lg text-4xl lg:text-[56px] lg:leading-[1.1] text-white mb-8 tracking-tight">
                            A Revolução da <br />
                            <span className="hero-title-accent bronze-text block mt-2">Beleza de Dentro para Fora.</span>
                        </h1>
                        
                        <p className="font-body-lg text-white/70 mb-12 max-w-lg leading-relaxed">
                            Seja membro do Clube Allvity+ e domine a ciência da longevidade. Protocolos exclusivos de nutrição celular e alta performance estética desenhados pela pioneira do wellness no Brasil.
                        </p>
                        
                        <div className="flex flex-col sm:flex-row gap-5">
                            <button 
                                onClick={() => document.getElementById('produtos')?.scrollIntoView({ behavior: 'smooth' })}
                                className="bg-white text-primary px-12 py-5 rounded-xl font-label-bold text-label-bold uppercase tracking-widest hover:bg-[#ffdbcc] hover:text-primary transition-all shadow-2xl active:scale-95"
                            >
                                Assinar Agora
                            </button>
                            <button 
                                onClick={() => document.getElementById('produtos')?.scrollIntoView({ behavior: 'smooth' })}
                                className="border border-white/30 text-white px-12 py-5 rounded-xl font-label-bold text-label-bold uppercase tracking-widest hover:bg-white/5 transition-all active:scale-95"
                            >
                                Comprar Avulso
                            </button>
                        </div>
                    </div>
                    
                    <div className="relative">
                        {/* Hero Image */}
                        <div className="relative rounded-[2.5rem] overflow-hidden border border-white/20 shadow-2xl group max-w-md lg:max-w-lg mx-auto">
                            <img 
                                src="/assets/cris_home.jpg" 
                                alt="Cris Arcangeli - Allvity" 
                                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent pointer-events-none"></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 2. ELEVATED CLUB SECTION */}
            <section id="clube" className="py-section-padding px-gutter bg-white relative overflow-hidden">
                <div className="max-w-container-max mx-auto">
                    <div className="flex flex-col lg:flex-row justify-between items-end mb-20 gap-8">
                        <div className="max-w-2xl text-left">
                            <span className="text-secondary font-label-bold uppercase tracking-widest block mb-4">Vantagens Exclusivas</span>
                            <h2 className="font-headline-lg text-primary text-3xl lg:text-4xl">Acesso privilegiado ao <br /> ecossistema de elite Allvity+</h2>
                        </div>
                        <p className="font-body-md text-on-surface-variant lg:max-w-xs opacity-80 text-left">
                            Uma experiência desenhada para quem não aceita menos que a excelência em saúde e estética.
                        </p>
                    </div>
                    
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-20 text-left">
                        {/* Feature 1: Large Editorial */}
                        <div className="lg:col-span-8 group relative overflow-hidden bg-primary rounded-3xl p-10 text-on-primary flex flex-col justify-end min-h-[400px]">
                            <div className="absolute top-10 right-10 opacity-20 group-hover:scale-110 transition-transform duration-700">
                                <span className="material-symbols-outlined text-[120px] text-secondary-fixed">local_activity</span>
                            </div>
                            <div className="relative z-10 max-w-md">
                                <h4 className="font-headline-md text-3xl mb-4 bronze-text">Preços de Custo Direto da Fábrica</h4>
                                <p className="font-body-md text-white/70 mb-8">
                                    Assinantes eliminam intermediários e garantem margens reduzidas em todo o portfólio de produtos de luxo Allvity.
                                </p>
                                <button 
                                    onClick={() => handleBuyProduct('0edb3b19-6a09-41a8-a4e1-156792236af4', 'Clube Allvity+')}
                                    className="inline-flex items-center gap-2 font-label-bold uppercase text-secondary-fixed hover:gap-4 transition-all focus:outline-none"
                                >
                                    Assine Agora <span className="material-symbols-outlined text-sm">arrow_forward</span>
                                </button>
                            </div>
                        </div>
                        
                        {/* Feature 2: Side Column Top */}
                        <div className="lg:col-span-4 bg-surface-container rounded-3xl p-8 hover:shadow-xl transition-shadow border border-outline-variant/30 flex flex-col justify-between">
                            <div>
                                <span className="material-symbols-outlined text-secondary text-4xl mb-6 block">biotech</span>
                                <h4 className="font-headline-md text-xl mb-4 text-primary">Tecnologia Avançada</h4>
                                <p className="font-body-md text-on-surface-variant opacity-80 leading-relaxed">
                                    Early access a ativos proprietários e inovações mundiais em rejuvenescimento celular.
                                </p>
                            </div>
                        </div>
                        
                        {/* Feature 3: Side Column Bottom */}
                        <div className="lg:col-span-4 bg-surface-container-high rounded-3xl p-8 hover:shadow-xl transition-shadow border border-outline-variant/30 flex flex-col justify-between">
                            <div>
                                <span className="material-symbols-outlined text-secondary text-4xl mb-6 block">workspace_premium</span>
                                <h4 className="font-headline-md text-xl mb-4 text-primary">Concierge de Saúde</h4>
                                <p className="font-body-md text-on-surface-variant opacity-80 leading-relaxed">
                                    Seu tempo é precioso. Suporte VIP para agendamentos e consultoria nutricional exclusiva.
                                </p>
                            </div>
                        </div>
                        
                        {/* Feature 4: Comparisons Table */}
                        <div className="lg:col-span-8 bg-white border border-outline-variant rounded-3xl p-8 flex flex-col md:flex-row items-center gap-12 justify-between">
                            <div className="md:w-1/3">
                                <h4 className="font-headline-md text-primary text-xl mb-2">Por que ser Allvity+?</h4>
                                <p className="text-sm opacity-60">A economia média de um membro é de R$ 4.200/ano.</p>
                            </div>
                            <div className="flex-1 w-full grid grid-cols-2 gap-4">
                                <div className="p-4 bg-surface-container-low rounded-xl">
                                    <div className="text-[10px] uppercase font-bold text-on-surface-variant mb-2 opacity-50">Mercado Comum</div>
                                    <div className="flex items-center gap-2 text-primary font-bold line-through">100% Preço</div>
                                </div>
                                <div className="p-4 bg-secondary-fixed/30 rounded-xl border border-secondary/20 flex flex-col justify-between">
                                    <div>
                                        <div className="text-[10px] uppercase font-bold text-secondary mb-2">Clube Allvity+</div>
                                        <div className="flex items-center gap-2 text-primary font-extrabold text-lg">60% Preço</div>
                                    </div>
                                    <button 
                                        onClick={() => handleBuyProduct('0edb3b19-6a09-41a8-a4e1-156792236af4', 'Clube Allvity+')}
                                        className="text-[10px] font-bold uppercase tracking-wider text-secondary hover:text-primary transition-colors text-left mt-2 underline"
                                    >
                                        Adquirir Benefício
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. PREMIUM PRODUCT CATALOG SECTION */}
            <section id="produtos" className="py-20 bg-surface border-y border-outline-variant/30 text-left">
                <div className="max-w-container-max mx-auto px-gutter">
                    <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
                        <span className="text-secondary font-label-bold uppercase tracking-widest block">Tratamento de Performance</span>
                        <h2 className="font-headline-lg text-primary text-3xl md:text-4xl leading-tight">
                            Escolha a melhor dose para sua rotina
                        </h2>
                        <p className="font-body-md text-on-surface-variant opacity-85">
                            Experimente o colágeno avulso ou garanta os melhores benefícios de saúde continuada como membro do clube.
                        </p>
                    </div>

                    {isLoading ? (
                        <div className="flex flex-col items-center justify-center py-20 gap-4 w-full">
                            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-secondary"></div>
                            <p className="font-bold text-slate-400">Buscando produtos...</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
                            {productsList.map((prod) => (
                                <div 
                                    key={prod.id} 
                                    className={`rounded-[2rem] p-8 md:p-10 shadow-sm border flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:scale-[1.01] bg-white ${
                                        prod.isSubscription 
                                            ? 'border-secondary relative' 
                                            : 'border-outline-variant/30'
                                    }`}
                                >
                                    {prod.isSubscription && (
                                        <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-secondary text-white text-[9px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full shadow-md">
                                            Recomendado • VIP
                                        </span>
                                    )}
                                    
                                    <div>
                                        <div className="w-full aspect-video rounded-2xl overflow-hidden mb-6 bg-surface-container-low border border-outline-variant/30 flex items-center justify-center">
                                            <img src={prod.image} alt={prod.name} className="w-full h-full object-cover" />
                                        </div>
                                        
                                        <div className="space-y-2">
                                            <h3 className="text-2xl font-headline-md text-primary">{prod.name}</h3>
                                            <p className="font-body-md text-on-surface-variant opacity-80 leading-relaxed text-sm">
                                                {prod.description}
                                            </p>
                                        </div>

                                        <div className="my-8">
                                            <p className="text-[10px] text-secondary font-label-bold uppercase tracking-widest leading-none mb-1">
                                                {prod.isSubscription ? 'Assinatura Mensal' : 'Compra Única'}
                                            </p>
                                            <div className="flex items-baseline gap-2">
                                                <span className="text-4xl font-display-lg text-primary">
                                                    R$ {prod.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                                                </span>
                                                {prod.isSubscription && <span className="text-on-surface-variant/60 font-bold text-xs">/mês</span>}
                                            </div>
                                        </div>

                                        <ul className="space-y-3 mb-8">
                                            {prod.benefits.map((b, idx) => (
                                                <li key={idx} className="flex items-center gap-3 text-xs font-bold text-on-surface-variant">
                                                    <span className="material-symbols-outlined text-secondary text-lg">verified</span>
                                                    <span>{b}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <button
                                        onClick={() => handleBuyProduct(prod.id, prod.name)}
                                        className={`w-full py-4.5 rounded-xl font-label-bold text-label-bold uppercase tracking-widest transition-all shadow-md flex items-center justify-center gap-2 active:scale-95 ${
                                            prod.isSubscription
                                                ? 'bg-primary text-white hover:bg-secondary'
                                                : 'bg-secondary text-white hover:bg-primary'
                                        }`}
                                    >
                                        <span className="material-symbols-outlined text-lg">shopping_bag</span>
                                        {prod.isSubscription ? 'ASSINAR CLUB ALLVITY+' : 'COMPRAR POTE AVULSO'}
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* 4. CLINICS LOCATOR SECTION */}
            <section id="clinicas" className="py-section-padding px-gutter bg-primary text-on-primary text-left">
                <div className="max-w-container-max mx-auto">
                    <div className="grid lg:grid-cols-2 gap-20 items-center">
                        <div className="order-2 lg:order-1">
                            <span className="text-secondary-fixed-dim font-label-bold uppercase tracking-widest block mb-4">Unidades Físicas</span>
                            <h2 className="font-headline-lg text-4xl mb-8">Nossos <span className="bronze-text italic font-bold">Santuários de Longevidade</span></h2>
                            <div className="space-y-6">
                                {/* Featured Clinic Card */}
                                <div className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:bg-white/10 transition-colors cursor-pointer group">
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <span className="bg-secondary text-white text-[10px] px-2 py-0.5 rounded uppercase font-bold tracking-widest">Unidade Conceito</span>
                                            <h5 className="font-label-bold text-lg mt-2 uppercase text-white">Jardins, São Paulo</h5>
                                        </div>
                                        <span className="material-symbols-outlined text-secondary">stars</span>
                                    </div>
                                    <p className="text-white/60 text-sm mb-4">Rua Oscar Freire, 1200 - Atendimento Ultra Premium & Spa Celular.</p>
                                    <div className="flex gap-2">
                                        <span className="px-3 py-1 bg-white/5 rounded-full text-[10px] uppercase border border-white/10 text-white/80">Biotecnologia</span>
                                        <span className="px-3 py-1 bg-white/5 rounded-full text-[10px] uppercase border border-white/10 text-white/80">Concierge VIP</span>
                                    </div>
                                </div>
                                
                                {/* Standard Lists with map icons */}
                                <div className="flex items-center justify-between p-4 border-b border-white/10 hover:translate-x-2 transition-transform cursor-pointer">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 bg-white/5 rounded-lg flex items-center justify-center overflow-hidden border border-white/10">
                                            <svg className="w-full h-full opacity-40 text-white" viewBox="0 0 100 100">
                                                <path d="M10,10 Q50,50 90,10 T10,90" fill="none" stroke="currentColor"></path>
                                            </svg>
                                        </div>
                                        <div>
                                            <h6 className="font-label-bold uppercase text-white">Leblon, Rio de Janeiro</h6>
                                            <p className="text-xs text-white/50">Av. Ataulfo de Paiva, 800</p>
                                        </div>
                                    </div>
                                    <span className="material-symbols-outlined opacity-50 text-white">chevron_right</span>
                                </div>
                                
                                <div className="flex items-center justify-between p-4 border-b border-white/10 hover:translate-x-2 transition-transform cursor-pointer">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 bg-white/5 rounded-lg flex items-center justify-center overflow-hidden border border-white/10">
                                            <svg className="w-full h-full opacity-40 text-white" viewBox="0 0 100 100">
                                                <circle cx="50" cy="50" fill="none" r="30" stroke="currentColor"></circle>
                                            </svg>
                                        </div>
                                        <div>
                                            <h6 className="font-label-bold uppercase text-white">Savassi, Belo Horizonte</h6>
                                            <p className="text-xs text-white/50">Rua Fernandes Tourinho, 350</p>
                                        </div>
                                    </div>
                                    <span className="material-symbols-outlined opacity-50 text-white">chevron_right</span>
                                </div>
                            </div>
                            
                            <a 
                                href="https://api.whatsapp.com/send/?phone=5511999999999&text=Olá, quero saber mais sobre as unidades da Allvity."
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-10 inline-flex items-center gap-3 bg-secondary text-white px-10 py-4 rounded-xl font-label-bold text-label-bold uppercase hover:bg-secondary/90 transition-all shadow-xl active:scale-95"
                            >
                                Ver todas as 24 unidades <span className="material-symbols-outlined">map</span>
                            </a>
                        </div>
                        
                        <div className="order-1 lg:order-2 relative">
                            <div className="aspect-square bg-white/5 rounded-[3rem] border border-white/10 flex items-center justify-center relative overflow-hidden group">
                                {/* Stylized Map Graphic */}
                                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#ffffff 2px, transparent 2px)', backgroundSize: '40px 40px' }}></div>
                                <div className="relative z-10 flex flex-col items-center">
                                    <div className="w-32 h-32 bg-secondary/20 rounded-full flex items-center justify-center animate-pulse mb-8 border border-secondary/30">
                                        <span className="material-symbols-outlined text-secondary text-6xl">location_on</span>
                                    </div>
                                    <h4 className="text-2xl font-headline-md mb-2 text-white">Brasil em Foco</h4>
                                    <p className="text-white/50 text-sm">Presença em 12 capitais com expansão 2025.</p>
                                </div>
                                {/* Interaction indicator */}
                                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-4 px-6 py-3 bg-primary rounded-full border border-white/20 shadow-2xl">
                                    <span className="w-2 h-2 rounded-full bg-green-400"></span>
                                    <span className="text-[10px] font-bold uppercase tracking-widest text-white">Atendimento Disponível Agora</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 5. TESTIMONIALS SECTION */}
            <section id="sobrenos" className="py-section-padding px-gutter bg-surface overflow-hidden text-left">
                <div className="max-w-container-max mx-auto">
                    <div className="text-center mb-20">
                        <span className="text-secondary font-label-bold uppercase tracking-widest block mb-2">Comunidade Allvity</span>
                        <h2 className="font-headline-lg text-primary text-3xl md:text-4xl mb-4">Resultados que <span className="italic text-secondary">inspiram</span></h2>
                        <div className="flex justify-center gap-2">
                            <div className="w-12 h-1 bg-secondary rounded-full"></div>
                            <div className="w-4 h-1 bg-outline rounded-full"></div>
                            <div className="w-4 h-1 bg-outline rounded-full"></div>
                        </div>
                    </div>
                    
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {/* Testimonial 1 */}
                        <div className="bg-white p-10 rounded-[2rem] shadow-sm border border-outline-variant flex flex-col justify-between group hover:shadow-xl transition-all">
                            <div className="mb-10">
                                <span className="material-symbols-outlined text-secondary-fixed-dim text-6xl block mb-6 opacity-45">format_quote</span>
                                <p className="font-headline-md text-lg italic text-on-surface-variant leading-relaxed">
                                    "Minha rotina de cuidados mudou completamente. Os protocolos celulares me trouxeram uma energia que eu não sentia há anos."
                                </p>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="w-14 h-14 bg-surface-container rounded-full flex items-center justify-center font-bold text-primary border border-outline-variant">MS</div>
                                <div>
                                    <div className="flex items-center gap-2">
                                        <h6 className="font-label-bold text-primary uppercase">Mariana S.</h6>
                                        <span className="material-symbols-outlined text-blue-500 text-sm">verified</span>
                                    </div>
                                    <p className="text-xs text-on-surface-variant/60 font-semibold">Membro há 8 meses</p>
                                </div>
                            </div>
                        </div>
                        
                        {/* Testimonial 2 (Featured) */}
                        <div className="bg-primary p-10 rounded-[2rem] shadow-2xl text-on-primary flex flex-col justify-between transform lg:-translate-y-4">
                            <div className="mb-10">
                                <span className="material-symbols-outlined text-secondary-fixed text-6xl block mb-6">format_quote</span>
                                <p className="font-headline-md text-lg italic leading-relaxed text-white">
                                    "A qualidade dos produtos é indiscutível. O fato de ter a Cris por trás traz uma confiança enorme na curadoria científica."
                                </p>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="w-14 h-14 bg-secondary rounded-full flex items-center justify-center font-bold text-white border border-white/20">RF</div>
                                <div>
                                    <div className="flex items-center gap-2">
                                        <h6 className="font-label-bold text-white uppercase">Ricardo F.</h6>
                                        <span className="material-symbols-outlined text-secondary-fixed text-sm">verified</span>
                                    </div>
                                    <p className="text-xs text-on-primary/50 font-semibold">Assinante Premium</p>
                                </div>
                            </div>
                        </div>
                        
                        {/* Testimonial 3 */}
                        <div className="bg-white p-10 rounded-[2rem] shadow-sm border border-outline-variant flex flex-col justify-between group hover:shadow-xl transition-all">
                            <div className="mb-10">
                                <span className="material-symbols-outlined text-secondary-fixed-dim text-6xl block mb-6 opacity-45">format_quote</span>
                                <p className="font-headline-md text-lg italic text-on-surface-variant leading-relaxed">
                                    "As clínicas são maravilhosas. Atendimento impecável e tecnologia de ponta que realmente entrega resultados visíveis."
                                </p>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="w-14 h-14 bg-surface-container rounded-full flex items-center justify-center font-bold text-primary border border-outline-variant">CM</div>
                                <div>
                                    <div className="flex items-center gap-2">
                                        <h6 className="font-label-bold text-primary uppercase">Carla M.</h6>
                                        <span className="material-symbols-outlined text-blue-500 text-sm">verified</span>
                                    </div>
                                    <p className="text-xs text-on-surface-variant/60 font-semibold">Cliente da Clínica SP</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 5.5. PARTNERS SECTION */}
            <section className="py-16 px-gutter bg-surface text-center border-t border-slate-100">
                <div className="max-w-container-max mx-auto">
                    <span className="text-secondary font-label-bold uppercase tracking-widest block mb-4 text-xs">Conexões Estratégicas</span>
                    <h2 className="font-headline-lg text-primary text-2xl lg:text-3xl mb-12">Empresas Parceiras</h2>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 items-center justify-items-center gap-10 md:gap-16">
                        <div className="flex items-center justify-center p-6 bg-white rounded-3xl shadow-sm border border-outline-variant h-28 w-full max-w-[240px] transition-transform hover:-translate-y-1 hover:shadow-md">
                            <img src="/assets/partner_empire.jpg" alt="Grupo Empire For The World" className="max-h-16 max-w-full object-contain" />
                        </div>
                        <div className="flex items-center justify-center p-6 bg-white rounded-3xl shadow-sm border border-outline-variant h-28 w-full max-w-[240px] transition-transform hover:-translate-y-1 hover:shadow-md">
                            <img src="/assets/partner_danivilela.jpg" alt="EMPREENDA com Dani Vilela" className="max-h-16 max-w-full object-contain" />
                        </div>
                        <div className="flex items-center justify-center p-6 bg-white rounded-3xl shadow-sm border border-outline-variant h-28 w-full max-w-[240px] transition-transform hover:-translate-y-1 hover:shadow-md">
                            <img src="/assets/partner_thsbt.jpg" alt="TH+ sbt" className="max-h-16 max-w-full object-contain" />
                        </div>
                        <div className="flex items-center justify-center p-6 bg-white rounded-3xl shadow-sm border border-outline-variant h-28 w-full max-w-[240px] transition-transform hover:-translate-y-1 hover:shadow-md">
                            <img src="/assets/partner_empireflix.jpg" alt="Empire Flix" className="max-h-16 max-w-full object-contain" />
                        </div>
                    </div>
                </div>
            </section>

            {/* 6. FAQ (ACCORDION) */}
            <section id="faq" className="py-section-padding px-gutter bg-white text-left">
                <div className="max-w-3xl mx-auto">
                    <div className="text-center mb-16">
                        <span className="font-label-bold uppercase text-secondary tracking-widest text-[11px]">Suporte ao Membro</span>
                        <h2 className="font-headline-lg text-primary text-3xl mt-4">Dúvidas Frequentes</h2>
                    </div>
                    
                    <div className="space-y-4">
                        {faqs.map((faq, idx) => (
                            <div 
                                key={idx} 
                                className="group bg-surface-container-low rounded-2xl border border-transparent open:border-outline-variant open:bg-white transition-all duration-300"
                            >
                                <button
                                    onClick={() => toggleFaq(idx)}
                                    className="w-full flex justify-between items-center cursor-pointer p-8 text-left focus:outline-none"
                                >
                                    <h6 className="font-headline-md text-lg text-primary pr-8">{faq.q}</h6>
                                    <span className={`material-symbols-outlined text-secondary transition-transform duration-300 ${activeFaq === idx ? 'rotate-45' : ''}`}>
                                        add
                                    </span>
                                </button>
                                
                                {activeFaq === idx && (
                                    <div className="px-8 pb-8 animate-in fade-in slide-in-from-top-2 duration-200">
                                        <p className="font-body-md text-on-surface-variant leading-relaxed text-sm">
                                            {faq.a}
                                        </p>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

        </div>
    );
};

export default HomePage;
