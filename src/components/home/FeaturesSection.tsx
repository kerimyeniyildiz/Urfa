import { motion } from 'motion/react';
import { Music, Utensils, Users } from 'lucide-react';

const FEATURES = [
  {
    icon: <Music className="w-8 h-8 text-brand-red" />,
    title: "Canlı Müzik & Türküler",
    desc: "Urfa'nın en iyi yerel sanatçılarından canlı performanslar, uzun havalar ve hareketli türküler."
  },
  {
    icon: <Utensils className="w-8 h-8 text-brand-red" />,
    title: "Zengin Yöresel Menü",
    desc: "Gözünüzün önünde yoğrulan çiğ köfte, mırra, şıllık tatlısı ve Urfa'ya özgü lezzetler."
  },
  {
    icon: <Users className="w-8 h-8 text-brand-red" />,
    title: "Tarihi Konak Atmosferi",
    desc: "Yüzlerce yıllık tarihi taş konakta, şark köşelerinde otantik bir deneyim."
  }
];

export default function FeaturesSection() {
  return (
    <section id="neler-var" className="py-12 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-dark mb-4">Gecede Sizi Neler Bekliyor?</h2>
          <div className="w-24 h-1 bg-brand-gold mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {FEATURES.map((feature, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="bg-stone-50 p-8 rounded-2xl text-center hover:shadow-lg transition-shadow border border-stone-100"
            >
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-brand-dark mb-3">{feature.title}</h3>
              <p className="text-stone-600 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
