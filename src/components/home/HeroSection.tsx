import { motion } from 'motion/react';
import { Phone, Star, CheckCircle2, ChevronDown, MessageCircle } from 'lucide-react';

const PHONE_NUMBER = "+90 544 784 70 90";
const WHATSAPP_LINK = "https://wa.me/905447847090";

export default function HeroSection() {
  return (
    <section className="relative min-h-[100svh] flex items-center justify-center overflow-hidden pt-28 pb-16">
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=2070&auto=format&fit=crop" 
          alt="Urfa Sıra Gecesi Atmosferi" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
          // Hero image should load eagerly, no loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-black/80"></div>
      </div>
      
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white mb-6">
            <Star className="w-4 h-4 text-brand-gold fill-brand-gold" />
            <span className="text-sm font-medium tracking-wide">Şanlıurfa'nın En Çok Tercih Edilen Sıra Gecesi</span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Gerçek Urfa Kültürünü <br className="hidden md:block"/>
            <span className="text-brand-gold">Bizimle Yaşayın</span>
          </h1>
          <p className="text-lg md:text-xl text-stone-200 mb-10 max-w-2xl mx-auto leading-relaxed">
            Tarihi konakta, usta sanatçıların dilinden türküler, yoğrulan çiğ köfte ve eşsiz Urfa lezzetleriyle unutulmaz bir geceye davetlisiniz.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href={`tel:${PHONE_NUMBER.replace(/\s/g, '')}`} className="w-full sm:w-auto bg-brand-red hover:bg-red-800 text-white px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center gap-3 transition-all shadow-[0_0_20px_rgba(185,28,28,0.4)] hover:shadow-[0_0_30px_rgba(185,28,28,0.6)] transform hover:-translate-y-1">
              <Phone className="w-5 h-5" />
              Hemen Yerini Ayırt
            </a>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto bg-[#25D366] hover:bg-[#20bd5a] text-white px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center gap-3 transition-all shadow-lg transform hover:-translate-y-1">
              <MessageCircle className="w-5 h-5" />
              WhatsApp'tan Yaz
            </a>
          </div>
          
          <div className="mt-12 flex items-center justify-center gap-8 text-stone-300 text-sm font-medium">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-brand-gold" />
              <span>Ücretsiz Otopark</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-brand-gold" />
              <span>Aileye Özel Alanlar</span>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <a href="#hakkimizda" className="text-white/70 hover:text-white transition-colors">
          <ChevronDown className="w-8 h-8" />
        </a>
      </div>
    </section>
  );
}
