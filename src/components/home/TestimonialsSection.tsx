import { motion } from 'motion/react';
import { Star, ExternalLink } from 'lucide-react';

const TESTIMONIALS = [
  {
    name: "Hakan Çetinkaya",
    avatar: "https://ui-avatars.com/api/?name=Hakan+Çetinkaya&background=0D8ABC&color=fff",
    time: "2 hafta önce",
    text: "Hayatımda katıldığım en otantik sıra gecesiydi. Çiğ köfte harikaydı, müzikler ruhumuzu dinlendirdi. Kesinlikle tavsiye ederim.",
    rating: 5,
    reviewsCount: "12 değerlendirme"
  },
  {
    name: "Selin Y.",
    avatar: "https://ui-avatars.com/api/?name=Selin+Y&background=E11D48&color=fff",
    time: "1 ay önce",
    text: "Ailece gittik ve çok memnun kaldık. İlgi alaka üst düzeydeydi. Tarihi konağın atmosferi büyüleyici.",
    rating: 5,
    reviewsCount: "Yerel Rehber · 45 değerlendirme"
  },
  {
    name: "İbrahim Halil",
    avatar: "https://ui-avatars.com/api/?name=İbrahim+Halil&background=16A34A&color=fff",
    time: "3 hafta önce",
    text: "Urfa'ya gelip de buraya uğramadan dönmeyin. Yemekler lezzetli, ortam şahane. Çalışanlara teşekkürler.",
    rating: 5,
    reviewsCount: "8 değerlendirme"
  },
  {
    name: "Murat Öztürk",
    avatar: "https://ui-avatars.com/api/?name=Murat+Öztürk&background=D97706&color=fff",
    time: "2 ay önce",
    text: "Mekan çok temiz ve otantik. Yemeklerin lezzeti damağımızda kaldı. Özellikle sıra gecesi ekibinin performansı muazzamdı. Herkese tavsiye ediyorum.",
    rating: 5,
    reviewsCount: "Yerel Rehber · 112 değerlendirme"
  },
  {
    name: "Esra & Tolga",
    avatar: "https://ui-avatars.com/api/?name=Esra+Tolga&background=4F46E5&color=fff",
    time: "1 hafta önce",
    text: "Arkadaş grubumuzla gittik, inanılmaz eğlendik. Hizmet kalitesi çok iyi, fiyatlar sundukları deneyime göre gayet makul. Urfa'daki en iyi adres.",
    rating: 5,
    reviewsCount: "24 değerlendirme"
  },
  {
    name: "Gökhan B.",
    avatar: "https://ui-avatars.com/api/?name=Gökhan+B&background=9333EA&color=fff",
    time: "3 ay önce",
    text: "Tarihi dokuyu bozmadan harika bir işletme kurmuşlar. Ailemle unutulmaz bir akşam geçirdik. Çiğ köfte yoğurma şovu çok keyifliydi.",
    rating: 5,
    reviewsCount: "Yerel Rehber · 67 değerlendirme"
  }
];

export default function TestimonialsSection() {
  return (
    <section id="yorumlar" className="py-12 md:py-20 bg-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-dark mb-4">Misafirlerimiz Ne Diyor?</h2>
          <div className="w-24 h-1 bg-brand-gold mx-auto rounded-full mb-6"></div>
          <div className="flex items-center justify-center gap-2 text-stone-600">
            <span className="font-bold text-xl text-brand-dark">4.9</span>
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-[#FBBC04] fill-[#FBBC04]" />
              ))}
            </div>
            <span>(450+ Google Değerlendirmesi)</span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((testimonial, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-6 rounded-xl shadow-[0_2px_10px_rgba(0,0,0,0.08)] border border-stone-100 flex flex-col h-full"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <img 
                    src={testimonial.avatar} 
                    alt={testimonial.name} 
                    className="w-10 h-10 rounded-full"
                    loading="lazy"
                  />
                  <div>
                    <p className="font-bold text-stone-800 text-sm">{testimonial.name}</p>
                    <p className="text-xs text-stone-500">{testimonial.reviewsCount}</p>
                  </div>
                </div>
                {/* Google G icon SVG */}
                <svg className="w-6 h-6" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
              </div>
              
              <div className="flex items-center gap-2 mb-3">
                <div className="flex gap-0.5">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-[#FBBC04] fill-[#FBBC04]" />
                  ))}
                </div>
                <span className="text-xs text-stone-500">{testimonial.time}</span>
              </div>
              
              <p className="text-stone-700 text-sm leading-relaxed flex-grow">
                {testimonial.text}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a 
            href="https://maps.google.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white hover:bg-stone-50 text-brand-dark px-6 py-3 rounded-full font-bold border border-stone-200 shadow-sm transition-all hover:shadow-md"
          >
            Google Haritalar'da Tüm Yorumları Gör
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
