import { motion } from 'motion/react';

export default function AboutSection() {
  return (
    <section id="hakkimizda" className="py-12 md:py-20 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full md:w-1/2"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-brand-dark mb-4">Tarihi Konakta Asırlık Gelenek</h2>
            <div className="w-20 h-1 bg-brand-gold mb-8 rounded-full"></div>
            <p className="text-stone-600 leading-relaxed mb-6">
              Şanlıurfa'nın kalbinde, Balıklıgöl'e yürüme mesafesinde bulunan tarihi konağımızda, asırlık sıra gecesi geleneğini aslına uygun olarak yaşatıyoruz.
            </p>
            <p className="text-stone-600 leading-relaxed mb-6">
              Amacımız sadece bir yemek sunmak değil, misafirlerimize Urfa'nın köklü kültürünü, müziğini ve misafirperverliğini en samimi haliyle hissettirmektir. Usta aşçılarımızın ellerinden çıkan yöresel lezzetler ve yerel sanatçılarımızın icra ettiği türkülerle unutulmaz bir gece vadediyoruz.
            </p>
            <div className="grid grid-cols-2 gap-6 mt-8">
              <div className="border-l-4 border-brand-gold pl-4">
                <p className="text-3xl font-bold text-brand-dark">15+</p>
                <p className="text-sm text-stone-500 font-medium">Yıllık Tecrübe</p>
              </div>
              <div className="border-l-4 border-brand-gold pl-4">
                <p className="text-3xl font-bold text-brand-dark">50B+</p>
                <p className="text-sm text-stone-500 font-medium">Mutlu Misafir</p>
              </div>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full md:w-1/2"
          >
            <img 
              src="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1974&auto=format&fit=crop" 
              alt="Tarihi Konak" 
              className="rounded-2xl shadow-2xl w-full h-[400px] object-cover"
              referrerPolicy="no-referrer"
              loading="lazy"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
