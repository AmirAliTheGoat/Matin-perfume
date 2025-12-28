import React, { useState, useEffect } from 'react';
import { Menu, ShoppingBag, Instagram, Phone, X, ChevronDown, CheckCircle, ArrowLeft, Star, Quote, MessageCircle } from 'lucide-react';
import { PRODUCTS, TESTIMONIALS, FAQS } from './data';
import QuizModal from './components/QuizModal';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openFAQ, setOpenFAQ] = useState<number | null>(0);
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-etern-black text-white font-sans selection:bg-etern-gold selection:text-black pb-20 md:pb-0">
      
      {/* Quiz Modal */}
      <QuizModal isOpen={isQuizOpen} onClose={() => setIsQuizOpen(false)} />

      {/* Navigation */}
      <nav className={`fixed w-full z-40 transition-all duration-300 border-b border-white/5 ${scrolled ? 'bg-black/90 backdrop-blur-md py-3' : 'bg-transparent py-5'}`}>
        <div className="container mx-auto px-6 flex items-center justify-between">
          
          <div className="flex items-center gap-4">
             <button onClick={() => setIsMenuOpen(true)} className="text-white hover:text-etern-gold transition-colors md:hidden">
              <Menu size={24} />
            </button>
            <a href="https://instagram.com/eternperfumess" target="_blank" rel="noreferrer" className="hidden md:block text-white hover:text-etern-gold transition-colors">
              <Instagram size={20} />
            </a>
          </div>

          <div className="text-2xl font-serif tracking-[0.2em] font-bold text-center">
            <span className="text-white">ETER</span><span className="text-etern-gold">N</span>
          </div>

          <div className="flex items-center gap-4">
             <button className="text-white hover:text-etern-gold transition-colors">
              <ShoppingBag size={20} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-black z-50 transform transition-transform duration-300 ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-6 flex justify-between items-center border-b border-white/10">
          <span className="text-xl font-serif tracking-widest">ETERN</span>
          <button onClick={() => setIsMenuOpen(false)} className="text-white"><X size={24} /></button>
        </div>
        <div className="flex flex-col p-8 space-y-6 text-xl font-light">
          <a href="#products" onClick={() => setIsMenuOpen(false)} className="border-b border-white/5 pb-4">مجموعه عطرها</a>
          <a href="#about" onClick={() => setIsMenuOpen(false)} className="border-b border-white/5 pb-4">درباره ما</a>
          <a href="#faq" onClick={() => setIsMenuOpen(false)} className="border-b border-white/5 pb-4">سوالات متداول</a>
          <button onClick={() => {setIsMenuOpen(false); setIsQuizOpen(true);}} className="text-etern-gold text-right">تست هوشمند عطر</button>
        </div>
      </div>

      {/* Hero Section */}
      <header className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Overlay */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent z-10"></div>
          <img 
            src="https://drive.google.com/uc?export=view&id=1ZfERp5UbhIEqkksLSvzvN3D9cFN6bGOC" 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-60"
          />
        </div>

        <div className="relative z-20 text-center px-6 max-w-2xl mt-20">
          <p className="text-etern-gold tracking-widest text-sm uppercase mb-4 animate-fade-in">Maison De Parfum</p>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6 drop-shadow-xl">
            رایحه‌ای که <br/>
            <span className="text-white/90">فراموش نمی‌شود</span>
          </h1>
          <p className="text-white/80 text-lg mb-8 font-light">
            تجربه لوکس عطرهای اکستریت (Extrait) با ماندگاری فراتر از انتظار
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <button 
              onClick={() => setIsQuizOpen(true)}
              className="px-8 py-4 bg-etern-gold text-black font-bold text-sm tracking-wide uppercase hover:bg-white transition-colors duration-300 shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:shadow-[0_0_30px_rgba(212,175,55,0.5)]"
            >
              عطر مناسب خودتو پیدا کن
            </button>
             <a 
              href="#products"
              className="px-8 py-4 border border-white/30 text-white font-bold text-sm tracking-wide uppercase hover:border-etern-gold hover:text-etern-gold transition-colors duration-300"
            >
              مشاهده محصولات
            </a>
          </div>
        </div>
      </header>

      {/* Trust Badges */}
      <section className="bg-etern-dark py-8 border-b border-white/5">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 text-center">
            <div className="flex flex-col items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-etern-gold">
                <CheckCircle size={20} />
              </div>
              <span className="text-xs md:text-sm text-gray-300">تطابق ۹۰٪+ با نت‌های اصلی</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-etern-gold">
                <Star size={20} />
              </div>
              <span className="text-xs md:text-sm text-gray-300">غلظت ۸۰٪ (Extrait)</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-etern-gold">
                <Phone size={20} />
              </div>
              <span className="text-xs md:text-sm text-gray-300">مشاوره رایگان تخصصی</span>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section id="products" className="py-20 container mx-auto px-4">
        <div className="flex justify-between items-end mb-12">
           <h2 className="text-2xl md:text-3xl font-bold border-r-4 border-etern-gold pr-4">
            محبوب‌ترین‌ها
           </h2>
           <a href="#" className="text-etern-gold text-sm hover:text-white transition-colors flex items-center gap-1">
            مشاهده همه <ArrowLeft size={14}/>
           </a>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
          {PRODUCTS.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              <div className="relative aspect-[3/4] bg-[#111] mb-4 overflow-hidden rounded-sm border border-white/5">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                />
                <div className="absolute top-4 right-4 bg-etern-gold text-black text-[10px] font-bold px-2 py-1 uppercase tracking-wider">
                  Extrait
                </div>
                {/* Quick Add Overlay */}
                <div className="absolute inset-x-0 bottom-0 bg-white text-black py-4 text-center translate-y-full group-hover:translate-y-0 transition-transform duration-300 font-bold text-sm">
                  افزودن به سبد خرید
                </div>
              </div>
              <h3 className="text-lg font-serif font-bold text-white group-hover:text-etern-gold transition-colors">{product.name}</h3>
              <p className="text-sm text-gray-400 mt-1 mb-2">{product.notes}</p>
              <p className="text-etern-gold font-medium">{product.price}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-[#111] border-y border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://drive.google.com/uc?export=view&id=1ZfERp5UbhIEqkksLSvzvN3D9cFN6bGOC" 
            className="w-full h-full object-cover opacity-10 blur-sm" 
            alt="CTA Background"
          />
        </div>
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
          <div className="md:w-1/2">
            <h2 className="text-3xl font-bold mb-4">هنوز مرددی؟ بذار عطر خودتو پیدا کنه!</h2>
            <p className="text-gray-400 leading-relaxed mb-6">
              انتخاب عطر بدون تست کردن سخته، اما نه با تست هوشمند اِترن.
              با پاسخ به چند سوال ساده درباره شخصیت و استایلت، دقیق‌ترین پیشنهاد رو بگیر.
            </p>
            <button 
              onClick={() => setIsQuizOpen(true)}
              className="inline-flex items-center gap-2 text-etern-gold font-bold border-b border-etern-gold pb-1 hover:text-white hover:border-white transition-colors text-lg"
            >
              شروع تست شخصیت‌شناسی عطر <ArrowLeft size={16} />
            </button>
          </div>
          <div className="md:w-1/3 w-full h-64 bg-black/50 backdrop-blur-sm border border-etern-gold/20 relative flex items-center justify-center p-8 text-center rounded-lg shadow-2xl">
             <div className="absolute inset-0 border border-etern-gold/10 m-2 rounded"></div>
             <div>
               <p className="text-sm uppercase tracking-widest text-white/50 mb-2">Perfume DNA</p>
               <h3 className="text-2xl font-serif text-etern-gold mb-2">تحلیل سلیقه بویایی</h3>
               <p className="text-xs text-white/60">مدت زمان: ۳ تا ۵ دقیقه</p>
             </div>
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section id="about" className="py-24 container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-20">
          <div className="w-full md:w-5/12 relative">
            <div className="aspect-[4/5] bg-gray-800 rounded-sm overflow-hidden relative group">
               <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10"></div>
               <img 
                 src="https://drive.google.com/uc?export=view&id=1_rQsrWdKoyDiisMA6umEqfNPQP-2uS7-" 
                 alt="Matin Founder" 
                 className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" 
                />
               <div className="absolute bottom-6 right-6 z-20 text-right">
                 <p className="text-white font-serif text-2xl">Matin</p>
                 <p className="text-etern-gold text-sm tracking-widest uppercase">Founder & Perfumer</p>
               </div>
            </div>
            <div className="absolute -top-6 -left-6 w-24 h-24 border-t-2 border-l-2 border-etern-gold/30 hidden md:block"></div>
            <div className="absolute -bottom-6 -right-6 w-24 h-24 border-b-2 border-r-2 border-etern-gold/30 hidden md:block"></div>
          </div>
          
          <div className="w-full md:w-7/12">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-[1px] bg-etern-gold"></div>
              <span className="text-etern-gold text-sm uppercase tracking-widest">داستان ما</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-8 leading-tight">سلام، من متین هستم! <br/><span className="text-gray-500 text-2xl">خالق برند اِترن</span></h2>
            
            <div className="space-y-6 text-gray-300 leading-8 text-lg font-light">
              <p>
                همه چیز از یک سوال تکراری شروع شد: 
                <span className="text-white font-medium mx-1 border-b border-etern-gold/50 pb-0.5">"چرا دیگه عطرها مثل قدیم موندگار نیستن؟"</span>
                من هم مثل شما خسته شده بودم از عطرهای گرونی که بعد از یک ساعت محو می‌شدن.
              </p>
              <p>
                عشق من به دنیای روایح باعث شد تا دنبال راه‌حل بگردم. نمی‌خواستم فقط فروشنده باشم؛ می‌خواستم "اعتماد" رو برگردونم. برای همین اِترن متولد شد. با یک قول ساده اما بزرگ: 
                <strong className="text-white block mt-2 font-normal">کیفیت اکستریت (Extrait)، غلظت واقعی ۸۰٪ و صداقت محض.</strong>
              </p>
              <p>
                تو پیج اینستاگرامم همیشه سعی کردم خود واقعیم باشم، بدون فیلتر و روتوش. اینجا هم همینه. هر عطری که اینجا می‌بینید، تکه‌تکه‌ش با وسواس انتخاب شده تا وقتی وارد اتاقی می‌شید، قبل از اینکه حرف بزنید، عطرتون شخصیتتون رو فریاد بزنه.
              </p>
            </div>
            
            <div className="mt-10 flex items-center gap-6">
               <img src="https://placehold.co/200x60/000/D4AF37?text=Matin+Signature" alt="Signature" className="h-14 opacity-80 invert filter brightness-0 invert" />
               <a href="https://instagram.com/eternperfumess" className="text-sm border-b border-white/30 pb-1 hover:text-etern-gold hover:border-etern-gold transition-colors">
                 دنبال کردن در اینستاگرام
               </a>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-[#0f0f0f] border-y border-white/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold mb-2">خانواده اِترن</h2>
            <p className="text-gray-500 text-sm">نظرات واقعی شما</p>
          </div>
          
          {/* Mobile Snap Scroll Container */}
          <div className="flex overflow-x-auto pb-8 gap-4 px-4 -mx-4 snap-x snap-mandatory scroll-smooth hide-scrollbar md:grid md:grid-cols-3 md:gap-6 lg:flex lg:overflow-visible lg:snap-none">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="min-w-[85vw] md:min-w-0 flex-1 bg-[#111] p-4 border border-white/5 rounded-xl snap-center relative group hover:border-etern-gold/20 transition-all duration-300 flex flex-col">
                
                {/* Header (Instagram Style) */}
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-etern-gold to-[#F2D06B] p-[1px]">
                     <div className="w-full h-full bg-black rounded-full flex items-center justify-center text-[10px] font-bold text-etern-gold">
                       {t.user.substring(0,2).toUpperCase()}
                     </div>
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-white flex items-center gap-1">
                      {t.user}
                    </h4>
                  </div>
                  <Instagram size={14} className="text-white/20 mr-auto" />
                </div>

                {/* Main Image */}
                <div className="aspect-square w-full bg-black rounded-lg overflow-hidden mb-4 border border-white/5">
                   <img src={t.image} alt={t.user} className="w-full h-full object-cover" />
                </div>

                {/* Comment */}
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                     <span className="text-white font-bold text-sm">{t.user}</span>
                     <span className="text-xs text-gray-400">{t.comment}</span>
                  </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/5">
                  <div className="flex text-etern-gold gap-0.5">
                    <Star size={10} fill="#D4AF37" />
                    <Star size={10} fill="#D4AF37" />
                    <Star size={10} fill="#D4AF37" />
                    <Star size={10} fill="#D4AF37" />
                    <Star size={10} fill="#D4AF37" />
                  </div>
                  <span className="text-[10px] text-gray-600">۲ ساعت پیش</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 container mx-auto px-4 max-w-3xl">
        <h2 className="text-2xl font-bold mb-10 text-center">سوالات شما</h2>
        <div className="space-y-4">
          {FAQS.map((faq, index) => (
            <div key={index} className="border border-white/10 rounded overflow-hidden">
              <button 
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between p-5 bg-white/5 hover:bg-white/10 transition-colors text-right"
              >
                <span className="font-medium text-white/90">{faq.question}</span>
                <ChevronDown 
                  size={20} 
                  className={`text-etern-gold transition-transform duration-300 ${openFAQ === index ? 'rotate-180' : ''}`} 
                />
              </button>
              <div 
                className={`overflow-hidden transition-all duration-300 ease-in-out ${openFAQ === index ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <div className="p-5 bg-black text-gray-400 text-sm leading-7 border-t border-white/5">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-white/10 pt-16 pb-24 md:pb-16">
        <div className="container mx-auto px-4 text-center md:text-right">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
            
            <div className="flex flex-col items-center md:items-start">
              <span className="text-2xl font-serif tracking-[0.2em] font-bold text-white mb-6 block">
                ETER<span className="text-etern-gold">N</span>
              </span>
              <p className="text-gray-500 text-sm leading-relaxed mb-6 max-w-xs">
                تخصصی‌ترین مرجع عطرهای اکستریت در ایران. ما رایحه‌ها را با عشق و علم ترکیب می‌کنیم.
              </p>
              <div className="flex gap-4">
                <a href="https://instagram.com/eternperfumess" className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-etern-gold hover:text-black hover:border-etern-gold transition-all">
                  <Instagram size={18} />
                </a>
                <a href="https://wa.me/989383516962" className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-green-500 hover:text-white hover:border-green-500 transition-all">
                  <Phone size={18} />
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6">دسترسی سریع</h4>
              <ul className="space-y-4 text-sm text-gray-500">
                <li><a href="#" className="hover:text-etern-gold transition-colors">صفحه اصلی</a></li>
                <li><a href="#products" className="hover:text-etern-gold transition-colors">فروشگاه</a></li>
                <li><a href="#faq" className="hover:text-etern-gold transition-colors">سوالات متداول</a></li>
                <li><a href="#" className="hover:text-etern-gold transition-colors">تماس با ما</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6">قوانین</h4>
              <ul className="space-y-4 text-sm text-gray-500">
                <li><a href="#" className="hover:text-etern-gold transition-colors">رویه ارسال</a></li>
                <li><a href="#" className="hover:text-etern-gold transition-colors">شرایط مرجوعی</a></li>
                <li><a href="#" className="hover:text-etern-gold transition-colors">حریم خصوصی</a></li>
              </ul>
            </div>

             <div>
              <h4 className="text-white font-bold mb-6">ارتباط با ما</h4>
              <ul className="space-y-4 text-sm text-gray-500">
                <li dir="ltr" className="text-right hover:text-white transition-colors cursor-pointer">+98 938 351 6962</li>
                <li>تهران، ایران</li>
                <li>@eternperfumess</li>
              </ul>
            </div>

          </div>
          
          <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-xs text-gray-600 gap-4">
            <p>© 2024 ETERN Perfumes. All rights reserved.</p>
            <p>Designed with ❤️ for Iran</p>
          </div>
        </div>
      </footer>

      {/* Sticky Mobile Bottom Bar */}
      <div className="fixed bottom-0 inset-x-0 bg-black/90 backdrop-blur-lg border-t border-white/10 p-4 md:hidden z-30 flex gap-3">
        <a 
          href="https://wa.me/989383516962" 
          className="flex-1 bg-white text-black font-bold py-3 rounded text-center text-sm hover:bg-gray-200 transition-colors"
        >
          مشاوره واتس‌اپ
        </a>
        <button 
           onClick={() => setIsQuizOpen(true)}
           className="flex-1 bg-etern-gold text-black font-bold py-3 rounded text-center text-sm hover:bg-[#c49f27] transition-colors"
        >
          تست انتخاب عطر
        </button>
      </div>

    </div>
  );
}

export default App;