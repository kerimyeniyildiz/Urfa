import { motion } from 'motion/react';

const FAQS = [
  { q: "Sıra gecesi saat kaçta başlıyor ve bitiyor?", a: "Programımız her akşam 19:30'da yemek servisi ile başlar, 20:00'de müzik başlar ve 23:30'a kadar devam eder." },
  { q: "Alkol servisi var mı?", a: "Hayır, tarihi konaklarımızda ve sıra gecesi programlarımızda alkol servisi bulunmamaktadır. Geleneksel içecekler servis edilir." },
  { q: "Çocuklar için uygun mu?", a: "Evet, programımız aileler ve çocuklar için son derece uygundur. Ailelere özel oturma düzenimiz mevcuttur." },
  { q: "Rezervasyon zorunlu mu?", a: "Özellikle hafta sonları ve tatil günlerinde yoğunluk yaşandığı için rezervasyon yaptırmanızı kesinlikle öneriyoruz." }
];

export default function FaqSection() {
  return (
    <section id="sss" className="py-12 md:py-20 bg-stone-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-dark mb-4">Sıkça Sorulan Sorular</h2>
          <div className="w-24 h-1 bg-brand-gold mx-auto rounded-full"></div>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100 hover:shadow-md transition-shadow"
            >
              <h4 className="text-lg font-bold text-brand-dark mb-2 flex items-start gap-3">
                <span className="text-brand-gold">S.</span> {faq.q}
              </h4>
              <p className="text-stone-600 pl-7">{faq.a}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
