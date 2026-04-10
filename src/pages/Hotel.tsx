import { motion } from 'motion/react';
import { Helmet } from 'react-helmet-async';
import { Phone, MapPin, Wifi, Coffee, Wind, ShieldCheck, CheckCircle2, BedDouble, Users } from 'lucide-react';

const PHONE_NUMBER = "+90 544 784 70 90";
const PHONE_DISPLAY = "0544 784 70 90";
const WHATSAPP_LINK = "https://wa.me/905447847090";

const ROOMS = [
  {
    title: "Tarihi Taş Oda",
    description: "Otantik Urfa taş mimarisiyle dekore edilmiş, modern olanaklara sahip standart odamız.",
    capacity: "2 Kişilik",
    bed: "1 Çift Kişilik Yatak",
    image: "https://picsum.photos/seed/urfa-room1/800/600",
    features: ["Klima", "Ücretsiz WiFi", "Mini Bar", "Özel Banyo", "Saç Kurutma Makinesi"]
  },
  {
    title: "Cumbalı Konak Odası",
    description: "Geleneksel ahşap cumbası ve geniş oturma alanıyla tarihi dokuyu iliklerinize kadar hissedeceğiniz özel odamız.",
    capacity: "2-3 Kişilik",
    bed: "1 Çift Kişilik, 1 Tek Kişilik Yatak",
    image: "https://picsum.photos/seed/urfa-room2/800/600",
    features: ["Klima", "Ücretsiz WiFi", "Mini Bar", "Özel Banyo", "Oturma Alanı", "Avlu Manzarası"]
  },
  {
    title: "Geniş Aile Süiti",
    description: "Kalabalık aileler ve gruplar için tasarlanmış, birbirine geçmeli iki odadan oluşan geniş süitimiz.",
    capacity: "4-5 Kişilik",
    bed: "1 Çift Kişilik, 3 Tek Kişilik Yatak",
    image: "https://picsum.photos/seed/urfa-room3/800/600",
    features: ["2 Adet Klima", "Ücretsiz WiFi", "Geniş Banyo", "Oturma Grubu", "Çay/Kahve Seti"]
  }
];

const AMENITIES = [
  { icon: Coffee, title: "Yöresel Kahvaltı", desc: "Her sabah taze ve organik yöresel ürünlerle hazırlanan serpme kahvaltı." },
  { icon: Wifi, title: "Ücretsiz WiFi", desc: "Otelimizin her köşesinde kesintisiz yüksek hızlı internet erişimi." },
  { icon: Wind, title: "Klimalı Odalar", desc: "Yazın serin, kışın sıcak tutan modern iklimlendirme sistemleri." },
  { icon: ShieldCheck, title: "Güvenli Turizm", desc: "Hijyen standartlarına uygun, düzenli dezenfekte edilen odalar." }
];

export default function Hotel() {
  return (
    <div className="pt-0 bg-stone-50 min-h-screen">
      <Helmet>
        <title>Urfa Tarihi Konak Otel | Eşsiz Konaklama Deneyimi</title>
        <meta name="description" content="Şanlıurfa'nın kalbinde, tarihi dokusu bozulmamış taş konakta unutulmaz bir konaklama deneyimi yaşayın. Hemen rezervasyon yapın." />
      </Helmet>

      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/urfa-mansion/1920/1080" 
            alt="Tarihi Urfa Konağı" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto mt-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-block bg-brand-gold/20 backdrop-blur-sm border border-brand-gold/50 text-brand-gold px-6 py-2 rounded-full font-bold tracking-widest uppercase text-sm mb-6"
          >
            Tarihi Konak Otel
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
          >
            Tarihin İçinde, <br className="hidden md:block" />
            <span className="text-brand-gold">Eşsiz Bir Konaklama</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-2xl text-stone-200 mb-10 max-w-3xl mx-auto"
          >
            Şanlıurfa'nın kalbinde, yüzlerce yıllık taş konağımızda geçmişe yolculuk yapın.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <a href={`tel:${PHONE_NUMBER.replace(/\s/g, '')}`} className="bg-brand-red hover:bg-red-800 text-white px-8 py-4 rounded-full font-bold text-lg transition-colors flex items-center justify-center gap-2 shadow-xl">
              <Phone className="w-5 h-5" />
              Hemen Ara: {PHONE_DISPLAY}
            </a>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="bg-[#25D366] hover:bg-[#20bd5a] text-white px-8 py-4 rounded-full font-bold text-lg transition-colors flex items-center justify-center gap-2 shadow-xl">
              WhatsApp'tan Yazın
            </a>
          </motion.div>
        </div>
      </section>

      {/* Amenities */}
      <section className="py-16 bg-white relative -mt-10 z-20 rounded-t-[3rem] shadow-[0_-10px_40px_rgba(0,0,0,0.1)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {AMENITIES.map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="flex flex-col items-center text-center p-6 rounded-2xl bg-stone-50 border border-stone-100 hover:shadow-lg transition-shadow"
              >
                <div className="w-16 h-16 bg-brand-gold/10 rounded-full flex items-center justify-center mb-4 text-brand-gold">
                  <item.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-brand-dark mb-2">{item.title}</h3>
                <p className="text-stone-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Rooms Section */}
      <section className="py-20 bg-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-brand-dark mb-4">Odalarımız</h2>
            <div className="w-24 h-1 bg-brand-gold mx-auto rounded-full mb-6"></div>
            <p className="text-lg text-stone-600 max-w-2xl mx-auto">
              Tarihi dokuyu bozmadan, modern konforunuz için özenle tasarlanmış odalarımızda huzurla konaklayın.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {ROOMS.map((room, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-stone-200 flex flex-col"
              >
                <div className="h-64 overflow-hidden relative">
                  <img 
                    src={room.image} 
                    alt={room.title} 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <h3 className="text-2xl font-bold text-brand-dark mb-3">{room.title}</h3>
                  <p className="text-stone-600 mb-6 flex-grow">{room.description}</p>
                  
                  <div className="flex items-center gap-4 mb-6 text-sm font-medium text-stone-700 bg-stone-50 p-3 rounded-lg">
                    <div className="flex items-center gap-1.5">
                      <Users className="w-4 h-4 text-brand-gold" />
                      {room.capacity}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <BedDouble className="w-4 h-4 text-brand-gold" />
                      {room.bed}
                    </div>
                  </div>

                  <ul className="space-y-2 mb-8">
                    {room.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-2 text-stone-600">
                        <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <a 
                    href={WHATSAPP_LINK} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-full bg-brand-dark hover:bg-black text-white py-3 rounded-xl font-bold text-center transition-colors mt-auto"
                  >
                    Fiyat Al & Rezervasyon Yap
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Location/CTA Section */}
      <section className="py-20 bg-brand-dark text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')]"></div>
        </div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <MapPin className="w-16 h-16 text-brand-gold mx-auto mb-6" />
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Şehrin Tam Kalbindeyiz</h2>
          <p className="text-xl text-stone-300 mb-10">
            Balıklıgöl'e, tarihi çarşılara ve müzere yürüme mesafesinde. <br className="hidden md:block" />
            Gündüz Urfa'yı keşfedin, akşam konağımızın avlusunda yorgunluğunuzu atın.
          </p>
          <p className="text-2xl font-bold text-brand-gold mb-8">
            Camikebir 1351. Sokak No:3<br/>Eyyübiye / Şanlıurfa
          </p>
          <a href={`tel:${PHONE_NUMBER.replace(/\s/g, '')}`} className="inline-flex items-center gap-3 bg-white text-brand-dark px-8 py-4 rounded-full font-bold text-xl hover:bg-stone-100 transition-colors shadow-xl">
            <Phone className="w-6 h-6" />
            Bizi Arayın: {PHONE_DISPLAY}
          </a>
        </div>
      </section>
    </div>
  );
}
