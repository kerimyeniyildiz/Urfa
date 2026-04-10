import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Calendar, User, ArrowRight } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

export const BLOG_POSTS = [
  {
    id: "urfa-sira-gecesi-tarihcesi",
    title: "Urfa Sıra Gecesi Geleneğinin Tarihçesi",
    excerpt: "Yüzyıllardır süregelen, Şanlıurfa'nın en önemli kültürel miraslarından biri olan sıra gecelerinin kökeni nereye dayanıyor?",
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2069&auto=format&fit=crop",
    date: "15 Mayıs 2026",
    author: "Ahmet Usta",
    category: "Kültür"
  },
  {
    id: "cig-kofte-nasil-yogrulur",
    title: "Gerçek Urfa Çiğ Köftesinin Sırları",
    excerpt: "İsotun etle buluştuğu o muazzam an... Gerçek bir Urfa çiğ köftesi yoğurmanın püf noktaları ve malzemelerin önemi.",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=2069&auto=format&fit=crop",
    date: "02 Nisan 2026",
    author: "Şef Mehmet",
    category: "Lezzet"
  },
  {
    id: "urfa-turkuleri-ve-hikayeleri",
    title: "Urfa Türküleri ve Arkasındaki Hikayeler",
    excerpt: "Sıra gecelerinde söylenen, yüreklere dokunan o meşhur Urfa türkülerinin bilinmeyen hikayeleri.",
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1974&auto=format&fit=crop",
    date: "20 Mart 2026",
    author: "Hasan Hoca",
    category: "Müzik"
  },
  {
    id: "sira-gecesi-kiyafetleri",
    title: "Sıra Gecelerinde Geleneksel Kıyafetler",
    excerpt: "Yöresel kıyafetlerin sıra gecesi atmosferine kattığı değer ve bu kıyafetlerin anlamları.",
    image: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?q=80&w=2070&auto=format&fit=crop",
    date: "10 Şubat 2026",
    author: "Zeynep Yılmaz",
    category: "Kültür"
  }
];

export default function BlogList() {
  return (
    <div className="pt-32 pb-20 bg-stone-50 min-h-screen">
      <Helmet>
        <title>Blog & Kültür | Urfa Sıra Gecesi</title>
        <meta name="description" content="Şanlıurfa'nın zengin kültürü, sıra gecesi geleneği, eşsiz lezzetleri ve müzik tarihi hakkında yazılarımız." />
      </Helmet>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-brand-dark mb-4">Blog & Kültür</h1>
          <div className="w-24 h-1 bg-brand-gold mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-stone-600 max-w-2xl mx-auto">
            Şanlıurfa'nın zengin kültürü, sıra gecesi geleneği, eşsiz lezzetleri ve müzik tarihi hakkında yazılarımız.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post, idx) => (
            <motion.div 
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-stone-100 hover:shadow-xl transition-all group flex flex-col"
            >
              <Link to={`/blog/${post.id}`} className="block relative h-60 overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute top-4 left-4 bg-brand-red text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  {post.category}
                </div>
              </Link>
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center gap-4 text-sm text-stone-500 mb-4">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {post.date}
                  </div>
                  <div className="flex items-center gap-1">
                    <User className="w-4 h-4" />
                    {post.author}
                  </div>
                </div>
                <Link to={`/blog/${post.id}`}>
                  <h2 className="text-xl font-bold text-brand-dark mb-3 group-hover:text-brand-red transition-colors line-clamp-2">
                    {post.title}
                  </h2>
                </Link>
                <p className="text-stone-600 mb-6 line-clamp-3 flex-grow">
                  {post.excerpt}
                </p>
                <Link 
                  to={`/blog/${post.id}`} 
                  className="inline-flex items-center gap-2 text-brand-red font-bold hover:text-red-800 transition-colors mt-auto"
                >
                  Devamını Oku <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
