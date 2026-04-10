import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, Calendar, User, Share2, Facebook, Twitter, Linkedin, MessageCircle, ArrowRight, Home, ChevronDown, ChevronUp } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import toast from 'react-hot-toast';
import { BLOG_POSTS } from './BlogList';

export default function BlogPost() {
  const { id } = useParams();
  const post = BLOG_POSTS.find(p => p.id === id) || BLOG_POSTS[0];
  const relatedPosts = BLOG_POSTS.filter(p => p.id !== post.id).slice(0, 3);

  const [activeHeading, setActiveHeading] = useState('');
  const [isTocOpen, setIsTocOpen] = useState(false);

  // Mock content for TOC with different heading levels
  const headings = [
    { id: 'giris', text: 'Giriş', level: 2 },
    { id: 'tarihce', text: 'Tarihsel Gelişim', level: 2 },
    { id: 'ilk-yillar', text: 'İlk Yıllar', level: 3 },
    { id: 'onemi', text: 'Kültürel Önemi', level: 2 },
    { id: 'gunumuz', text: 'Günümüzde Sıra Geceleri', level: 2 },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const headingElements = headings.map(h => document.getElementById(h.id));
      for (let i = headingElements.length - 1; i >= 0; i--) {
        const el = headingElements[i];
        if (el && el.getBoundingClientRect().top <= 100) {
          setActiveHeading(headings[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToHeading = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Yorumunuz başarıyla gönderildi. Onaylandıktan sonra yayınlanacaktır.');
    (e.target as HTMLFormElement).reset();
  };

  return (
    <div className="pt-28 pb-20 bg-stone-50 min-h-screen">
      <Helmet>
        <title>{post.title} | Urfa Sıra Gecesi Blog</title>
        <meta name="description" content={post.excerpt} />
      </Helmet>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumbs */}
        <nav className="flex text-sm text-stone-500 mb-8 overflow-x-auto whitespace-nowrap pb-2" aria-label="Breadcrumb">
          <ol className="inline-flex items-center space-x-1 md:space-x-3">
            <li className="inline-flex items-center">
              <Link to="/" className="hover:text-brand-red transition-colors flex items-center">
                <Home className="w-4 h-4" />
                <span className="sr-only">Ana Sayfa</span>
              </Link>
            </li>
            <li>
              <div className="flex items-center">
                <ChevronRight className="w-4 h-4 mx-1 shrink-0" />
                <Link to="/blog" className="hover:text-brand-red transition-colors">Blog</Link>
              </div>
            </li>
            <li aria-current="page">
              <div className="flex items-center">
                <ChevronRight className="w-4 h-4 mx-1 shrink-0" />
                <span className="text-stone-800 font-medium truncate max-w-[200px] sm:max-w-md">{post.title}</span>
              </div>
            </li>
          </ol>
        </nav>

        {/* Main Content */}
        <article>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-3xl overflow-hidden shadow-sm border border-stone-100"
          >
            <div className="h-[400px] w-full relative">
              <img 
                src={post.image} 
                alt={post.title} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <div className="absolute top-6 left-6 bg-brand-red text-white text-sm font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">
                {post.category}
              </div>
            </div>

            <div className="p-8 md:p-12">
              <div className="flex flex-wrap items-center gap-6 text-sm text-stone-500 mb-6 border-b border-stone-100 pb-6">
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-brand-gold" />
                  {post.date}
                </div>
                <div className="flex items-center gap-2">
                  <User className="w-5 h-5 text-brand-gold" />
                  {post.author}
                </div>
              </div>

              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-dark mb-8 leading-tight">
                {post.title}
              </h1>

              <div className="prose prose-stone prose-lg max-w-none">
                <p className="lead text-xl text-stone-600 font-medium mb-8">
                  {post.excerpt}
                </p>

                {/* TOC inside content - Collapsible */}
                <div className="bg-stone-50 rounded-2xl border border-stone-100 mb-10 overflow-hidden">
                  <button 
                    onClick={() => setIsTocOpen(!isTocOpen)}
                    className="w-full p-6 flex items-center justify-between text-left hover:bg-stone-100 transition-colors"
                  >
                    <h3 className="text-lg font-bold text-brand-dark uppercase tracking-wider m-0">İçindekiler</h3>
                    {isTocOpen ? <ChevronUp className="w-5 h-5 text-stone-500" /> : <ChevronDown className="w-5 h-5 text-stone-500" />}
                  </button>
                  
                  <AnimatePresence>
                    {isTocOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <nav className="space-y-1 px-6 pb-6">
                          {headings.map((heading) => (
                            <a
                              key={heading.id}
                              href={`#${heading.id}`}
                              onClick={(e) => scrollToHeading(e, heading.id)}
                              className={`block py-1.5 px-3 rounded-lg transition-colors ${
                                heading.level === 3 ? 'ml-4 text-base' : 'font-medium'
                              } ${
                                activeHeading === heading.id 
                                  ? 'bg-brand-red/10 text-brand-red font-bold' 
                                  : 'text-stone-600 hover:bg-stone-100 hover:text-brand-dark'
                              }`}
                            >
                              {heading.text}
                            </a>
                          ))}
                        </nav>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <h2 id="giris" className="text-2xl font-bold text-brand-dark mt-10 mb-4">Giriş</h2>
                <p>
                  Şanlıurfa denilince akla ilk gelen kültürel değerlerden biri şüphesiz "Sıra Gecesi"dir. 
                  Sıra gecesi sadece müzik dinlenen, çiğ köfte yenilen bir eğlence ortamı değil; aynı zamanda 
                  bir mektep, bir sohbet meclisi ve dayanışma örneğidir.
                </p>

                <h2 id="tarihce" className="text-2xl font-bold text-brand-dark mt-10 mb-4">Tarihsel Gelişim</h2>
                <p>
                  Sıra gecelerinin tarihi çok eskilere dayanır. Eskiden Urfa'da esnafın, eşrafın ve gençlerin 
                  kendi aralarında haftanın belirli günlerinde sırayla birbirlerinin evlerinde toplanmasıyla 
                  başlayan bu gelenek, zamanla kurumsallaşmıştır.
                </p>

                <h3 id="ilk-yillar" className="text-xl font-bold text-brand-dark mt-8 mb-3">İlk Yıllar</h3>
                <p>
                  İlk yıllarda sıra geceleri daha çok dini ve ilmi sohbetlerin yapıldığı, Kuran-ı Kerim okunduğu 
                  ve tasavvufi konuların tartışıldığı meclislerdi. Müzik, bu meclislerin sadece bir parçasıydı.
                </p>
                <p>
                  Bu toplantılarda sadece müzik icra edilmez, aynı zamanda memleket meseleleri konuşulur, 
                  ihtiyaç sahiplerine yardım toplanır ve gençlere edep, adap öğretilirdi.
                </p>

                <h2 id="onemi" className="text-2xl font-bold text-brand-dark mt-10 mb-4">Kültürel Önemi</h2>
                <p>
                  Sıra gecesi, Urfa müziğinin yaşatıldığı ve yeni nesillere aktarıldığı en önemli konservatuardır. 
                  Usta-çırak ilişkisi içerisinde birçok sanatçı bu gecelerde yetişmiştir. Gazeller, hoyratlar ve 
                  türküler bu meclislerde en saf haliyle icra edilir.
                </p>

                <h2 id="gunumuz" className="text-2xl font-bold text-brand-dark mt-10 mb-4">Günümüzde Sıra Geceleri</h2>
                <p>
                  Günümüzde sıra geceleri, turizmin de etkisiyle daha çok konukevlerinde ve tarihi konaklarda 
                  düzenlenmektedir. Geleneksel yapısı kısmen değişse de, Urfa kültürünü misafirlere tanıtmak 
                  açısından büyük bir misyon üstlenmektedir.
                </p>
              </div>

              {/* Share */}
              <div className="mt-12 pt-8 border-t border-stone-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="font-bold text-brand-dark flex items-center gap-2">
                  <Share2 className="w-5 h-5" /> Bu Yazıyı Paylaş:
                </span>
                <div className="flex gap-3">
                  <button className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center text-stone-600 hover:bg-[#1877F2] hover:text-white transition-colors">
                    <Facebook className="w-5 h-5" />
                  </button>
                  <button className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center text-stone-600 hover:bg-[#1DA1F2] hover:text-white transition-colors">
                    <Twitter className="w-5 h-5" />
                  </button>
                  <button className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center text-stone-600 hover:bg-[#0A66C2] hover:text-white transition-colors">
                    <Linkedin className="w-5 h-5" />
                  </button>
                  <button className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center text-stone-600 hover:bg-[#25D366] hover:text-white transition-colors">
                    <MessageCircle className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Author Box */}
          <div className="mt-10 bg-white p-8 rounded-3xl shadow-sm border border-stone-100 flex flex-col sm:flex-row gap-6 items-center sm:items-start">
            <div className="w-24 h-24 rounded-full bg-stone-200 shrink-0 overflow-hidden">
              <img 
                src={`https://ui-avatars.com/api/?name=${post.author}&background=8B1818&color=fff&size=150`} 
                alt={post.author} 
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="text-center sm:text-left">
              <h3 className="text-xl font-bold text-brand-dark mb-2">Yazar: {post.author}</h3>
              <p className="text-stone-600 mb-4">
                Şanlıurfa kültürüne gönül vermiş, yıllarını sıra gecesi geleneğini araştırmaya ve yaşatmaya adamış bir kültür elçisi.
              </p>
              <Link to="/blog" className="text-brand-red font-medium hover:underline">
                Yazarın tüm yazıları
              </Link>
            </div>
          </div>

          {/* Comments Section */}
          <div className="mt-10 bg-white p-8 rounded-3xl shadow-sm border border-stone-100">
            <h3 className="text-2xl font-bold text-brand-dark mb-8 flex items-center gap-3">
              <MessageCircle className="w-6 h-6 text-brand-red" />
              Yorumlar (2)
            </h3>
            
            <div className="space-y-8 mb-10">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-stone-200 shrink-0 overflow-hidden">
                  <img src="https://ui-avatars.com/api/?name=Ali+Veli&background=D6C4A3&color=fff" alt="Ali Veli" loading="lazy" />
                </div>
                <div>
                  <div className="flex items-baseline gap-3 mb-1">
                    <h4 className="font-bold text-brand-dark">Ali Veli</h4>
                    <span className="text-xs text-stone-500">2 gün önce</span>
                  </div>
                  <p className="text-stone-600">Çok aydınlatıcı bir yazı olmuş. Urfa'ya geldiğimde mutlaka bu deneyimi yaşamak istiyorum.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-stone-200 shrink-0 overflow-hidden">
                  <img src="https://ui-avatars.com/api/?name=Ayşe+Yılmaz&background=D6C4A3&color=fff" alt="Ayşe Yılmaz" loading="lazy" />
                </div>
                <div>
                  <div className="flex items-baseline gap-3 mb-1">
                    <h4 className="font-bold text-brand-dark">Ayşe Yılmaz</h4>
                    <span className="text-xs text-stone-500">1 hafta önce</span>
                  </div>
                  <p className="text-stone-600">Geçen ay mekanınızdaydık, gerçekten yazıda anlattığınız gibi muazzam bir atmosferdi. Çiğ köfte harikaydı!</p>
                </div>
              </div>
            </div>

            <h4 className="text-lg font-bold text-brand-dark mb-4">Bir Yorum Bırakın</h4>
            <form className="space-y-4" onSubmit={handleCommentSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input type="text" required placeholder="Adınız Soyadınız" className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-brand-gold focus:border-transparent" />
                <input type="email" required placeholder="E-posta Adresiniz" className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-brand-gold focus:border-transparent" />
              </div>
              <textarea rows={4} required placeholder="Yorumunuz..." className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-brand-gold focus:border-transparent"></textarea>
              <button type="submit" className="bg-brand-dark hover:bg-black text-white px-8 py-3 rounded-xl font-bold transition-colors">
                Yorumu Gönder
              </button>
            </form>
          </div>
        </article>

        {/* Related Posts (Moved to bottom, 3 cards) */}
        <div className="mt-20">
          <div className="text-center mb-10">
            <h3 className="text-3xl font-bold text-brand-dark mb-4">İlgili Yazılar</h3>
            <div className="w-16 h-1 bg-brand-gold mx-auto rounded-full"></div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {relatedPosts.map(rp => (
              <Link key={rp.id} to={`/blog/${rp.id}`} className="group block bg-white rounded-2xl overflow-hidden shadow-sm border border-stone-100 hover:shadow-xl transition-all">
                <div className="h-48 overflow-hidden">
                  <img 
                    src={rp.image} 
                    alt={rp.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 text-xs text-stone-500 mb-3">
                    <Calendar className="w-3.5 h-3.5" />
                    {rp.date}
                  </div>
                  <h4 className="font-bold text-brand-dark group-hover:text-brand-red transition-colors line-clamp-2 mb-2">
                    {rp.title}
                  </h4>
                  <span className="inline-flex items-center gap-1 text-sm text-brand-red font-medium mt-2">
                    Yazıyı Oku <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
