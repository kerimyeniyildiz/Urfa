import { Phone } from 'lucide-react';

const PHONE_NUMBER = "+90 544 784 70 90";
const PHONE_DISPLAY = "0544 784 70 90";

export default function CtaSection() {
  return (
    <section className="py-12 md:py-16 bg-brand-red relative overflow-hidden">
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#fff 2px, transparent 2px)', backgroundSize: '30px 30px' }}></div>
      <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Bu Akşam İçin Yerinizi Ayırttınız Mı?</h2>
        <p className="text-red-100 text-lg mb-10">Hafta sonları ve özel günlerde kontenjanımız hızla dolmaktadır. Yerinizi garantiye almak için hemen bizi arayın.</p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a href={`tel:${PHONE_NUMBER.replace(/\s/g, '')}`} className="bg-white text-brand-red px-8 py-4 rounded-full font-bold text-xl flex items-center justify-center gap-3 hover:bg-stone-100 transition-colors shadow-xl">
            <Phone className="w-6 h-6" />
            {PHONE_DISPLAY}
          </a>
        </div>
      </div>
    </section>
  );
}
