import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

const PHONE_NUMBER = "+90 544 784 70 90";

const MENU_COURSES = [
  { name: "Karşılama", items: "Mırra (Acı Kahve) İkramı" },
  { name: "Başlangıçlar", items: "Gözünüzün önünde yoğrulan etli/etsiz Çiğ Köfte, Ayran" },
  { name: "Ana Yemek", items: "Urfa Kebap, Patlıcanlı Kebap veya Tavuk Şiş (Seçmeli)" },
  { name: "Ara Sıcaklar", items: "İçli Köfte, Semsek, Ağzı Açık" },
  { name: "Tatlı & Meyve", items: "Şıllık Tatlısı, Mevsim Meyveleri Tabağı" },
  { name: "İçecekler", items: "Sınırsız Çay ve Su" }
];

export default function MenuSection() {
  return (
    <section id="menu" className="py-12 md:py-20 bg-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full md:w-1/2"
          >
            <img 
              src="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=2069&auto=format&fit=crop" 
              alt="Urfa Çiğ Köfte" 
              className="rounded-2xl shadow-2xl w-full h-[500px] object-cover"
              referrerPolicy="no-referrer"
              loading="lazy"
            />
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full md:w-1/2"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-brand-dark mb-4">Standart Menümüz</h2>
            <div className="w-20 h-1 bg-brand-gold mb-8 rounded-full"></div>
            
            <div className="space-y-6">
              {MENU_COURSES.map((course, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="mt-1">
                    <CheckCircle2 className="w-5 h-5 text-brand-gold" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-brand-dark">{course.name}</h4>
                    <p className="text-stone-600 mt-1">{course.items}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 p-6 bg-white rounded-xl border border-stone-200 shadow-sm">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                  <p className="text-sm text-stone-500 font-medium uppercase tracking-wider">Kişi Başı Her Şey Dahil</p>
                  <p className="text-3xl font-bold text-brand-red mt-1">Fiyat Alınız</p>
                </div>
                <a href={`tel:${PHONE_NUMBER.replace(/\s/g, '')}`} className="bg-brand-dark hover:bg-black text-white px-6 py-3 rounded-lg font-medium transition-colors">
                  Fiyat Sor & Rezervasyon Yap
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
