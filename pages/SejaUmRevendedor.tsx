import React, { useState } from 'react';
import { Sparkles, ArrowRight, CheckCircle2, User, Mail, Phone, Instagram, MapPin, MessageSquare, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

const SejaUmRevendedor: React.FC = () => {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    whatsapp: '',
    instagram: '',
    cidadeEstado: '',
    mensagem: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const formatPhone = (value: string) => {
    return value
      .replace(/\D/g, '')
      .replace(/(\d{2})(\d)/, '($1) $2')
      .replace(/(\d{5})(\d)/, '$1-$2')
      .replace(/(-\d{4})\d+?$/, '$1');
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      whatsapp: formatPhone(e.target.value)
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.nome || !formData.email || !formData.whatsapp || !formData.instagram || !formData.cidadeEstado) {
      toast.error('Por favor, preencha todos os campos obrigatórios.');
      return;
    }

    setIsSubmitting(true);

    // Simulate sending lead data
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      toast.success('Solicitação enviada com sucesso!', { icon: '✨' });
    }, 1800);
  };

  return (
    <div className="bg-slate-50 min-h-screen py-16 px-4 font-sans select-none selection:bg-[#543E98]/20">
      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 bg-white rounded-[2.5rem] shadow-xl overflow-hidden border border-slate-100">
          
          {/* Left Column: Cover & Info */}
          <div className="md:col-span-5 bg-gradient-to-br from-[#543E98] to-[#372D54] p-8 md:p-12 text-white flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full blur-2xl"></div>
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-[#C5A85A]/10 rounded-full blur-2xl"></div>
            
            <div className="space-y-6 relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 text-white rounded-full text-[10px] font-black uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-[#C5A85A]" />
                <span>Oportunidade VIP</span>
              </div>
              <h2 className="text-3xl font-black leading-tight tracking-tight">
                Seja um Revendedor <span className="text-[#C5A85A]">Allvity</span>
              </h2>
              <p className="text-sm text-slate-200 leading-relaxed font-medium">
                Faça parte da nossa rede exclusiva de revendedores autorizados e lucre alto levando longevidade e beleza para seus clientes.
              </p>
            </div>

            <div className="space-y-4 pt-12 relative z-10">
              <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-slate-300">
                <span className="w-6 h-6 rounded-lg bg-white/10 flex items-center justify-center text-[#C5A85A]">✓</span>
                <span>Lucro imediato de até 40%</span>
              </div>
              <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-slate-300">
                <span className="w-6 h-6 rounded-lg bg-white/10 flex items-center justify-center text-[#C5A85A]">✓</span>
                <span>Materiais de marketing inclusos</span>
              </div>
              <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-slate-300">
                <span className="w-6 h-6 rounded-lg bg-white/10 flex items-center justify-center text-[#C5A85A]">✓</span>
                <span>Suporte premium via WhatsApp</span>
              </div>
            </div>

            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-12 relative z-10 leading-none">
              Allvity Oficial &copy; 2026
            </p>
          </div>

          {/* Right Column: Form */}
          <div className="md:col-span-7 p-8 md:p-12">
            {isSuccess ? (
              <div className="h-full flex flex-col justify-center items-center text-center space-y-6 animate-in fade-in zoom-in duration-500">
                <div className="w-20 h-20 bg-green-50 rounded-[2rem] flex items-center justify-center border border-green-100 shadow-sm text-green-500">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-black text-slate-900">Solicitação Enviada!</h3>
                  <p className="text-slate-500 text-sm max-w-sm mx-auto leading-relaxed">
                    Agradecemos seu interesse. Nossa equipe de expansão analisará suas redes e entrará em contato via WhatsApp nas próximas 24 horas.
                  </p>
                </div>
                <button
                  onClick={() => setIsSuccess(false)}
                  className="px-6 py-3 border border-slate-200 text-slate-700 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-slate-50 transition-colors"
                >
                  Voltar ao formulário
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <h3 className="text-xl font-black text-slate-900">Preencha seus dados</h3>
                  <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">
                    Preencha o formulário para avaliação cadastral
                  </p>
                </div>

                <div className="space-y-4">
                  {/* Name */}
                  <div className="relative">
                    <User className="absolute left-4 top-3.5 w-5 h-5 text-slate-300" />
                    <input
                      type="text"
                      required
                      placeholder="Nome Completo *"
                      className="w-full bg-slate-50 border border-slate-100 rounded-xl py-3.5 pl-12 pr-4 text-sm font-bold outline-none focus:border-[#543E98] focus:bg-white transition-all text-slate-800"
                      value={formData.nome}
                      onChange={e => setFormData({ ...formData, nome: e.target.value })}
                    />
                  </div>

                  {/* Email */}
                  <div className="relative">
                    <Mail className="absolute left-4 top-3.5 w-5 h-5 text-slate-300" />
                    <input
                      type="email"
                      required
                      placeholder="E-mail de Contato *"
                      className="w-full bg-slate-50 border border-slate-100 rounded-xl py-3.5 pl-12 pr-4 text-sm font-bold outline-none focus:border-[#543E98] focus:bg-white transition-all text-slate-800"
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>

                  {/* WhatsApp */}
                  <div className="relative">
                    <Phone className="absolute left-4 top-3.5 w-5 h-5 text-slate-300" />
                    <input
                      type="tel"
                      required
                      placeholder="WhatsApp (com DDD) *"
                      className="w-full bg-slate-50 border border-slate-100 rounded-xl py-3.5 pl-12 pr-4 text-sm font-bold outline-none focus:border-[#543E98] focus:bg-white transition-all text-slate-800"
                      value={formData.whatsapp}
                      onChange={handlePhoneChange}
                    />
                  </div>

                  {/* Instagram */}
                  <div className="relative">
                    <Instagram className="absolute left-4 top-3.5 w-5 h-5 text-slate-300" />
                    <input
                      type="text"
                      required
                      placeholder="User do Instagram (Ex: @seu_user) *"
                      className="w-full bg-slate-50 border border-slate-100 rounded-xl py-3.5 pl-12 pr-4 text-sm font-bold outline-none focus:border-[#543E98] focus:bg-white transition-all text-slate-800"
                      value={formData.instagram}
                      onChange={e => setFormData({ ...formData, instagram: e.target.value })}
                    />
                  </div>

                  {/* Cidade/Estado */}
                  <div className="relative">
                    <MapPin className="absolute left-4 top-3.5 w-5 h-5 text-slate-300" />
                    <input
                      type="text"
                      required
                      placeholder="Cidade / Estado *"
                      className="w-full bg-slate-50 border border-slate-100 rounded-xl py-3.5 pl-12 pr-4 text-sm font-bold outline-none focus:border-[#543E98] focus:bg-white transition-all text-slate-800"
                      value={formData.cidadeEstado}
                      onChange={e => setFormData({ ...formData, cidadeEstado: e.target.value })}
                    />
                  </div>

                  {/* Mensagem */}
                  <div className="relative">
                    <MessageSquare className="absolute left-4 top-3.5 w-5 h-5 text-slate-300" />
                    <textarea
                      placeholder="Diga-nos por que quer revender a Allvity (Opcional)"
                      rows={3}
                      className="w-full bg-slate-50 border border-slate-100 rounded-xl py-3.5 pl-12 pr-4 text-sm font-bold outline-none focus:border-[#543E98] focus:bg-white transition-all text-slate-800 resize-none"
                      value={formData.mensagem}
                      onChange={e => setFormData({ ...formData, mensagem: e.target.value })}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-[#543E98] text-white rounded-xl font-black text-xs uppercase tracking-widest shadow-lg shadow-[#543E98]/10 hover:shadow-xl hover:bg-[#372D54] transition-all flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      ENVIANDO...
                    </>
                  ) : (
                    <>
                      ENVIAR SOLICITAÇÃO
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default SejaUmRevendedor;
