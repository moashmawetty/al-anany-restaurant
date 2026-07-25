import React, { useState, useEffect, useRef } from 'react';
import { 
  Phone, 
  MapPin, 
  Menu as MenuIcon, 
  X, 
  Utensils, 
  Flame, 
  Star, 
  MessageCircle, 
  Globe, 
  ArrowRight, 
  Instagram, 
  Facebook, 
  Clock,
  Sparkles,
  Send,
  Loader2,
  ExternalLink,
  ShoppingCart,
  Zap
} from 'lucide-react';

const App = () => {
  const [isArabic, setIsArabic] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // --- Gemini API State ---
  const [isAiOpen, setIsAiOpen] = useState(false);
  const [aiInput, setAiInput] = useState('');
  const [aiChat, setAiChat] = useState([]);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiError, setAiError] = useState('');
  const chatEndRef = useRef(null);

  // روابط الهوية الأساسية والمعلومات
  const LOGO_SRC = "https://i.ibb.co/whYd306s/logo.png";
  const WHATSAPP_LINK = "https://wa.me/+201091156696";
  const TRAYS_FB_LINK = "https://www.facebook.com/share/p/1aWmaVgUtM/";
  const MEALS_FB_LINK = "https://www.facebook.com/share/p/1NZoGiCKV9/";
  const MENU_FB_LINK = "https://www.facebook.com/share/p/1ZpM3GFqMb/";
  const MAPS_LINK = "https://www.google.com/maps/search/العناني+مشويات+المنصورة";
  const CALL_LINK = "tel:+201033037101";
  const FACEBOOK_PAGE_LINK = "https://www.facebook.com/alanany.restaurant";

  const ADDRESS = "المنصورة – شارع جيهان أمام مساكن أعضاء هيئة التدريس أول الشارع (كاريزما كمبيوتر)";
  const PHONE_NUM = "01033037101";
  const LANDLINE = "0502369233";

  // ذاكرة الصواني (للشيف فقط)
  const traysInfo = `
    1. صينية السعادة: ٤ حمام، كيلو كفتة، كيلو كباب، كيلو شيش، ٨ سمبوسة، ٨ ممبار، أرز، بطاطس.
    2. صينية الوحوش: كيلو كفتة، كيلو كباب، كيلو شيش، كيلو سجق، ورق عنب، أرز، بطاطس.
    3. صينية البشوات: نص كفتة، نص كباب، ربع كبدة، ربع سجق، فرخة، ٤ حمام، ٥ ممبار، ٥ سمبوسة، ٥ رول لحمة، أرز، بطاطس.
    4. صينية العرسان: ٤ حمام، كيلو كباب وكفتة، فرخة، ورق عنب باللحمة، ٨ ممبار، ٨ سمبوسة، أرز، بطاطس.
    5. صينية الحبايب: ٤ حمام، نص كفتة، نص طرب، فرخة، ورق عنب، ٨ ممبار، ٨ سمبوسة، أرز، بطاطس.
    6. صينية الملوك: كيلو مشكل، فرخة، ١٢ قطعة شيش، ٤ قطع فيليه، ٨ ممبار، ٨ سمبوسة، ورق عنب، أرز، بطاطس.
    7. صينية العيلة: كيلو ونص مشكل، فرخة، ربع كبدة، ربع سجق، نص ممبار، أرز، بطاطس.
    8. صينية اللمة: نص كفتة، نص شيش، ٣ حمام، موزة مشوية، ٣ قطع فيليه، ٤ سمبوسة، أرز، بطاطس.
    9. صينية التوفير: كيلو إلا ربع كفتة، فرخة ونص، ٩ قطع شيش، ٣ قطع فيليه، ٣ ممبار، ٣ سمبوسة، أرز، بطاطس.
    10. صينية الأكيله: نص مشكل، نص فرخة، ٢ حمام، ٤ ممبار، ٤ سمبوسة، ٦ قطع شيش، ٢ فيليه صدور، ورق عنب، أرز، بطاطس.
    11. صينية العمدة: نص كفتة، نص شيش طاووق، نص فرخة، ربع سجق، ربع ممبار، ٤ فيليه، أرز، بطاطس.
    12. صينية المزاج: نص كفتة، نص فرخة، ١٠ رول لحمة، ٦ شيش، ٢ فيليه صدور، ٢ ممبار، ٢ سمبوسة، أرز، بطاطس.
  `;

  // --- Gemini API Integration ---
 const callGemini = async (userQuery) => {
  setIsAiLoading(true);
  setAiError('');

  const systemPrompt = isArabic 
    ? `أنت 'شيف العناني' من المنصورة. فنان المشويات وصاحب النفس الحلو. ردودك فكاهية، مبهجة، ومختصرة جداً.
       
       قواعد صارمة:
       1. ممنوع نهائياً استخدام كلمة "كرش" أو "كرشك". استخدم "مزاجك" أو "روقانك".
       2. ممنوع ذكر الأسعار نهائياً.
       3. لا تظهر روابط نصية (URLs) في الرد إطلاقاً.
       4. لكي يظهر زر المنيو، يجب أن ينتهي ردك بكلمة المنيو المخفية: ${MENU_FB_LINK}.
       5. لكي يظهر زر الطلب (واتساب)، يجب أن ينتهي ردك بكلمة الواتساب المخفية: ${WHATSAPP_LINK}.
       
       بيانات الصواني (للسرد عند السؤال):
       ${traysInfo}

       قواعد التنسيق:
       - الصواني: الاسم **بخط عريض** وتحته المكونات في سطر منفصل لكل صينية بأسلوب يفتح النفس.
       - الخاتمة الإجبارية لكل رد:
          ---
          📞 للاستفسار: ${PHONE_NUM} / ${LANDLINE}
          📍 العنوان: ${ADDRESS}
          ${MENU_FB_LINK}
          ${WHATSAPP_LINK}
          العنانى ... خليك فى المضمون`
    : `You are 'Chef Al-Anany'. Concise & funny. 
       Every response MUST include ${MENU_FB_LINK} and ${WHATSAPP_LINK} at the end for button logic.`;

  try {
    const response = await fetch("https://al-anany-restaurant.vercel.app/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: userQuery,
        systemPrompt,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data?.error?.message || data?.error || "API Error");
    }

    if (data.reply) {
      setAiChat(prev => [...prev, { role: 'assistant', content: data.reply }]);
    }
  } catch (err) {
    console.error("Gemini Error:", err);
    setAiError(err.message || "فيه مشكلة في السيرفر");
  } finally {
    setIsAiLoading(false);
  }
};

  const handleSendAi = (e) => {
    e.preventDefault();
    if (!aiInput.trim() || isAiLoading) return;
    const input = aiInput;
    setAiChat(prev => [...prev, { role: 'user', content: input }]);
    callGemini(input);
    setAiInput('');
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [aiChat]);

  // دالة لتنظيف النص من أي روابط قبل العرض
  const formatMsgContent = (text) => {
    const urlPattern = /(https?:\/\/[^\s]+)/g;
    return text.replace(urlPattern, '').trim();
  };

  // UI Content
  const ui = isArabic ? {
    nav: { home: "الرئيسية", about: "تراث العناني", categories: "الأصناف", gallery: "المعرض", contact: "تواصل معنا" },
    slogan: "العنانى ... خليك فى المضمون",
    hero: { title: "مشويات أصيلة بطعم لا يُنسى", call: "اتصل الآن", wa: "واتساب" },
    about: { 
      title: "تراث العناني", 
      p1: "لسنوات طويلة، كان العناني الوجهة الموثوقة لمن يبحثون عن المذاق الحقيقي للمشويات الشرقية في قلب المنصورة.",
      p2: "نحن نجمع بين التقنيات التقليدية في الشواء ومعايير الجودة الحديثة لنقدم لكم أجود أنواع الكباب والكفتة البلدي.",
      features: ["طعم أصيل", "لحوم بلدي", "خبراء شواء", "أجواء عائلية"]
    },
    categories: {
      title: "قائمة الطعام",
      items: [
        { title: "الصواني", desc: "تشكيلة متنوعة تناسب كل الأعداد واللمات.", icon: <Utensils />, link: TRAYS_FB_LINK },
        { title: "الوجبات المشوية", desc: "أطباق متكاملة تظبط مزاجك.", icon: <Flame />, link: MEALS_FB_LINK },
        { title: "سندوتشات", desc: "طعم أصيل في لقمة.", icon: <Star />, link: MENU_FB_LINK },
        { title: "المنيو الكامل", desc: "كل الأصناف الشرقية.", icon: <MenuIcon />, link: MENU_FB_LINK }
      ]
    },
    contact: { title: "موقعنا وتواصلنا", mapsCta: "افتح في خرائط جوجل" },
    ai: { btn: "شات العنانى", title: "شيف العناني", welcome: "يا هلا يا هلا! نورت شواية العناني.. اسألني عن الصواني أو الوجبات وهرد عليك في السريع! 😉" }
  } : {
    nav: { home: "Home", about: "Heritage", categories: "Menu", gallery: "Gallery", contact: "Contact" },
    slogan: "Al-Anany ... Always Guaranteed",
    hero: { title: "Authentic Grills With Unforgettable Flavor", call: "Call Now", wa: "WhatsApp" },
    about: { 
      title: "Al-Anany Heritage", 
      p1: "For many years, Al-Anany has been the trusted destination for those seeking the true taste of oriental grills in the heart of Mansoura.",
      p2: "We combine traditional grilling techniques with modern quality standards to offer you the finest types of kebab and kofta.",
      features: ["Authentic Taste", "Local Meat", "Grill Experts", "Family Atmosphere"]
    },
    categories: {
      title: "Our Menu",
      items: [
        { title: "Trays", desc: "A variety that suits all groups and gatherings.", icon: <Utensils />, link: TRAYS_FB_LINK },
        { title: "Grilled Meals", desc: "Complete dishes to satisfy your mood.", icon: <Flame />, link: MEALS_FB_LINK },
        { title: "Sandwiches", desc: "Authentic grill taste in one bite.", icon: <Star />, link: MENU_FB_LINK },
        { title: "Full Menu", desc: "Browse all of Al-Anany's secrets here.", icon: <MenuIcon />, link: MENU_FB_LINK }
      ]
    },
    contact: { title: "Contact & Location", mapsCta: "Open in Maps" },
    ai: { btn: "Al-Anany Chat", title: "Chef AI", welcome: "Welcome! Ask me about our trays or anything else! 😉" }
  };

  const galleryImages = [
    "https://images.unsplash.com/photo-1594041680534-e8c8cdebd659?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1623341214825-9f4f963727da?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1514327605112-b887c0e61c0a?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1544333346-64e4fe18274b?auto=format&fit=crop&w=600&get=80",
    "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80"
  ];

  return (
    <div className="min-h-screen bg-[#110B09] text-[#FFF9EB]" dir={isArabic ? 'rtl' : 'ltr'}>
      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Noto+Kufi+Arabic:wght@100;200;300;400;500;600;700;800;900&display=swap');
        * { font-family: 'Noto Kufi Arabic', sans-serif !important; }
        @keyframes fade-in-up { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in-up { animation: fade-in-up 0.5s ease-out forwards; }
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #C5A059; border-radius: 10px; }
      `}} />
      
      {/* Navbar */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-[#110B09]/95 backdrop-blur-md py-2 shadow-2xl' : 'bg-transparent py-4'}`}>
        <div className="container mx-auto px-6 flex items-center justify-between text-start">
          <div className="flex items-center gap-4">
            <img src={LOGO_SRC} alt="Logo" className="h-14 md:h-16" />
            <div className="hidden lg:block border-l border-[#C5A059]/30 pl-4 ml-4">
              <h1 className="text-xl font-bold text-[#C5A059] uppercase tracking-tighter text-start">العناني</h1>
              <p className="text-[10px] text-[#FFF9EB]/70 uppercase tracking-widest text-start">{ui.slogan}</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-8">
            {Object.keys(ui.nav).map(k => (
              <a key={k} href={`#${k}`} className="text-sm font-semibold hover:text-[#C5A059] transition-all uppercase">{ui.nav[k]}</a>
            ))}
            <button onClick={() => setIsArabic(!isArabic)} className="flex items-center gap-2 bg-[#C5A059]/10 border border-[#C5A059]/30 px-4 py-2 rounded-full text-xs font-bold transition-all shadow-sm">
              <Globe size={14} /> {isArabic ? 'ENGLISH' : 'العربية'}
            </button>
          </div>
          <button className="md:hidden text-[#C5A059]" onClick={() => setIsMenuOpen(true)}><MenuIcon size={32} /></button>
        </div>
      </nav>

      {/* Hero */}
      <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden text-center text-center">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-[#110B09]/50 via-[#110B09]/95 to-[#110B09] z-10"></div>
          <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center scale-105"></div>
        </div>
        <div className="container mx-auto px-6 relative z-20 flex flex-col items-center">
          <div className="mb-10 animate-fade-in-up text-center"><img src={LOGO_SRC} alt="Al-Anany" className="h-48 md:h-80 drop-shadow-2xl mx-auto" /></div>
          <h1 className="text-4xl md:text-7xl font-bold mb-8 leading-tight max-w-5xl text-white text-center">{ui.hero.title}</h1>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 w-full max-w-lg relative z-30">
            <a href={CALL_LINK} className="w-full sm:w-auto px-10 py-5 bg-[#C5A059] text-[#110B09] font-bold text-lg rounded-full shadow-2xl flex items-center justify-center gap-3">
              <Phone size={20} /> {ui.hero.call}
            </a>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto px-10 py-5 bg-transparent border-2 border-[#C5A059]/50 text-[#C5A059] font-bold text-lg rounded-full transition-all flex items-center justify-center gap-3 backdrop-blur-sm hover:bg-[#C5A059]/10">
              <MessageCircle size={22} /> {ui.hero.wa}
            </a>
          </div>
        </div>
      </section>

      {/* Heritage Section */}
      <section id="about" className="py-32 relative overflow-hidden bg-[#110B09]">
        <div className="container mx-auto px-6 text-start">
          <div className="flex flex-col lg:flex-row items-center gap-20">
            <div className="lg:w-1/2 relative group">
              <div className="absolute -inset-4 bg-[#C5A059]/10 rounded-[3rem] blur-3xl transition duration-700"></div>
              <img src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1000&q=80" alt="Grill" className="relative rounded-[3rem] border border-[#C5A059]/30 shadow-2xl transition duration-1000 group-hover:scale-105" />
            </div>
            <div className="lg:w-1/2 text-start">
              <SectionTitle subtitle={isArabic ? "تراثنا" : "Our Heritage"}>{ui.about.title}</SectionTitle>
              <div className="space-y-8 text-[#FFF9EB]/80 text-lg leading-relaxed text-start">
                <p>{ui.about.p1}</p>
                <p>{ui.about.p2}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 text-start">
                  {ui.about.features.map((f, i) => (
                    <div key={i} className="flex items-center gap-4 bg-[#C5A059]/5 p-6 rounded-2xl border border-[#C5A059]/20 hover:border-[#C5A059] transition-all">
                      <div className="text-[#C5A059]"><Star size={24} className="fill-current" /></div>
                      <span className="font-bold text-white text-lg">{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section id="categories" className="py-32 bg-[#0A0706]">
        <div className="container mx-auto px-6">
          <SectionTitle subtitle={isArabic ? "اكتشف" : "Discover"}>{ui.categories.title}</SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {ui.categories.items.map((cat, i) => (
              <div key={i} className="group bg-[#110B09] border border-[#C5A059]/10 p-10 rounded-[3rem] hover:border-[#C5A059] transition-all duration-500 hover:-translate-y-4 shadow-2xl text-center">
                <div className="mb-8 w-16 h-16 rounded-2xl bg-[#C5A059]/10 flex items-center justify-center text-[#C5A059] group-hover:bg-[#C5A059] group-hover:text-[#110B09] transition-all mx-auto">{React.cloneElement(cat.icon, { size: 36 })}</div>
                <h3 className="text-2xl font-bold text-white mb-4 text-center">{cat.title}</h3>
                <p className="text-[#FFF9EB]/50 mb-8 text-sm leading-relaxed text-center">{cat.desc}</p>
                <a href={cat.link} target="_blank" rel="noopener noreferrer" className="block w-full py-4 border border-[#C5A059]/30 rounded-2xl font-bold hover:bg-[#C5A059] hover:text-[#110B09] transition-all uppercase">{isArabic ? "عرض المزيد" : "View More"}</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-32 bg-[#110B09]">
        <div className="container mx-auto px-6 text-center">
          <SectionTitle subtitle={isArabic ? "قصة بصرية" : "Visual Story"}>{isArabic ? 'معرض الصور' : 'Visual Experience'}</SectionTitle>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 text-center text-center">
            {galleryImages.map((imgUrl, i) => (
              <div key={i} className="group relative aspect-square rounded-[2rem] overflow-hidden border border-[#C5A059]/10 shadow-lg mx-auto">
                <img src={imgUrl} alt="Grill" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-125" />
                <div className="absolute inset-0 bg-[#110B09]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                  <img src={LOGO_SRC} alt="Logo" className="h-16 object-contain opacity-70" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 bg-[#0A0706]">
        <div className="container mx-auto px-6 text-start">
          <SectionTitle subtitle={isArabic ? "زرنا" : "Visit Us"}>{ui.contact.title}</SectionTitle>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 text-start text-start text-start">
            <div className="bg-[#110B09] p-12 rounded-[3.5rem] border border-[#C5A059]/20 shadow-2xl space-y-10">
              <div className="flex items-start gap-6 text-start">
                <div className="bg-[#C5A059]/10 p-5 rounded-2xl text-[#C5A059]"><MapPin size={32} /></div>
                <div className="text-start"><h4 className="text-[#C5A059] font-bold uppercase mb-2 text-start">Location</h4><p className="text-white text-lg">{ADDRESS}</p></div>
              </div>
              <div className="flex items-start gap-6 text-start">
                <div className="bg-[#C5A059]/10 p-5 rounded-2xl text-[#C5A059]"><Phone size={32} /></div>
                <div className="text-start"><h4 className="text-[#C5A059] font-bold uppercase mb-2 text-start">Call</h4><a href={`tel:${PHONE_NUM}`} className="text-2xl font-bold">{PHONE_NUM}</a><p className="text-white/60">{LANDLINE}</p></div>
              </div>
            </div>
            <div className="rounded-[3.5rem] overflow-hidden border border-[#C5A059]/20 shadow-2xl min-h-[400px] relative text-center">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=1200&get=80')] bg-cover bg-center grayscale brightness-[0.25]"></div>
              <div className="relative z-10 h-full w-full flex flex-col items-center justify-center p-12 bg-[#110B09]/40 backdrop-blur-[4px]">
                <MapPin className="text-[#C5A059] mb-8 animate-bounce mx-auto" size={80} />
                <a href={MAPS_LINK} target="_blank" rel="noopener noreferrer" className="px-12 py-5 bg-[#C5A059] text-[#110B09] font-bold rounded-full hover:bg-white transition-all shadow-2xl uppercase mx-auto">{ui.contact.mapsCta}</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-24 bg-[#0A0706] border-t border-[#C5A059]/10 text-center text-center">
        <div className="container mx-auto px-6 flex flex-col items-center text-center text-center text-center">
          <img src={LOGO_SRC} alt="Logo" className="h-16 mb-8 mx-auto" />
          <div className="flex justify-center gap-8 mb-8 text-center mx-auto text-center text-center">
            <a href={FACEBOOK_PAGE_LINK} target="_blank" rel="noopener noreferrer" className="w-14 h-14 rounded-full border border-[#C5A059]/20 flex items-center justify-center text-[#C5A059] hover:bg-[#C5A059] hover:text-[#110B09] transition-all"><Facebook /></a>
            <a href="#" className="w-14 h-14 rounded-full border border-[#C5A059]/20 flex items-center justify-center text-[#C5A059] hover:bg-[#C5A059] hover:text-[#110B09] transition-all"><Instagram /></a>
          </div>
          <p className="text-white/20 text-sm font-bold uppercase tracking-widest text-center text-center text-center text-center">© {new Date().getFullYear()} TAREK EL-ANANY. {ui.slogan}</p>
        </div>
      </footer>

      {/* Floating Buttons */}
      <div className={`fixed bottom-32 ${isArabic ? 'left-10' : 'right-10'} z-50 flex flex-col gap-5 text-start`}>
        <a href={CALL_LINK} className="w-16 h-16 bg-[#C5A059] text-[#110B09] rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-90 border-4 border-[#110B09] transition-all shadow-lg mx-auto"><Phone size={28} /></a>
        <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="w-16 h-16 bg-[#25D366] text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-90 border-4 border-[#110B09] transition-all shadow-lg mx-auto"><MessageCircle size={32} /></a>
      </div>

      {/* Smart AI Chat Widget */}
      <div className={`fixed bottom-10 ${isArabic ? 'left-10' : 'right-10'} z-50`}>
        {!isAiOpen && (
          <button onClick={() => setIsAiOpen(true)} className="relative flex items-center gap-3 bg-gradient-to-r from-[#C5A059] to-[#8a6d36] text-[#110B09] px-6 py-4 rounded-full shadow-2xl hover:scale-105 font-bold transition-all shadow-[#C5A059]/20 group">
            <div className="relative w-5 h-5 flex items-center justify-center">
                <span className="w-4 h-4 bg-green-500 border-2 border-[#110B09] rounded-full shadow-[0_0_10px_rgba(34,197,94,0.8)] z-10"></span>
                <span className="absolute w-4 h-4 bg-green-500 rounded-full animate-ping opacity-75"></span>
            </div>
            <span>{ui.ai.btn}</span>
          </button>
        )}
        {isAiOpen && (
          <div className="w-[320px] sm:w-[400px] h-[500px] bg-[#1a1210] border border-[#C5A059]/30 rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-fade-in-up">
            <div className="bg-[#110B09] p-4 border-b border-[#C5A059]/20 flex justify-between items-center text-start">
              <div className="flex items-center gap-3 text-start">
                <div className="relative w-4 h-4 flex items-center justify-center">
                    <span className="w-3 h-3 bg-green-500 border border-[#110B09] rounded-full animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span>
                </div>
                <h4 className="font-bold text-[#C5A059]">{ui.ai.title}</h4>
              </div>
              <button onClick={() => setIsAiOpen(false)} className="text-white/50 hover:text-white transition-colors"><X size={20} /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 custom-scrollbar space-y-4">
              <div className="bg-[#C5A059]/10 p-3 rounded-2xl text-sm leading-relaxed border border-[#C5A059]/10 text-start">{ui.ai.welcome}</div>
              {aiChat.map((msg, i) => {
                const isAssistant = msg.role === 'assistant';
                const hasMenuLink = isAssistant && msg.content.includes(MENU_FB_LINK);
                const hasOrderLink = isAssistant && msg.content.includes(WHATSAPP_LINK);
                
                return (
                  <div key={i} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                    <div className={`max-w-[85%] p-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap text-start ${msg.role === 'user' ? 'bg-[#C5A059] text-[#110B09] font-medium shadow-md' : 'bg-[#2a1d1a] border border-[#C5A059]/10'}`}>
                      {isAssistant ? formatMsgContent(msg.content) : msg.content}
                    </div>
                    
                    <div className="flex flex-wrap gap-2 mt-2">
                      {hasMenuLink && (
                        <a href={MENU_FB_LINK} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-[#C5A059] text-[#110B09] px-4 py-2 rounded-xl font-bold text-xs hover:brightness-110 transition-all shadow-md active:scale-95">
                          <Utensils size={14} /> {isArabic ? "المنيو - MENU" : "MENU"} <ExternalLink size={12} />
                        </a>
                      )}
                      
                      {hasOrderLink && (
                        <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-[#25D366] text-white px-4 py-2 rounded-xl font-bold text-xs hover:brightness-110 transition-all shadow-md active:scale-95 animate-pulse">
                          <ShoppingCart size={14} /> {isArabic ? "اطلب الآن - ORDER NOW" : "ORDER NOW"} <MessageCircle size={12} />
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
              {isAiLoading && (
                <div className="flex justify-start text-start">
                  <div className="bg-[#2a1d1a] p-3 rounded-2xl flex items-center gap-2 border border-[#C5A059]/10 text-center mx-auto text-center">
                    <Loader2 size={16} className="animate-spin text-[#C5A059]" />
                    <span className="text-xs text-[#C5A059]">{isArabic ? 'لحظات… جارٍ تجهيز المزاج 🔥😎' : 'Moments... preparing the mood 🔥😎'}</span>
                  </div>
                </div>
              )}
              {aiError && <div className="text-center text-xs text-red-400 p-2 text-center mx-auto text-center">{aiError}</div>}
              <div ref={chatEndRef} />
            </div>
            <form onSubmit={handleSendAi} className="p-4 bg-[#110B09] border-t border-[#C5A059]/10 flex gap-2">
              <input type="text" value={aiInput} onChange={(e) => setAiInput(e.target.value)} placeholder={isArabic ? "اطلب واتمنى من الشيف..." : "Ask Chef..."} className="flex-1 bg-white/5 border border-[#C5A059]/20 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-[#C5A059] transition-all text-start" />
              <button type="submit" disabled={isAiLoading} className="w-10 h-10 bg-[#C5A059] text-[#110B09] rounded-xl flex items-center justify-center hover:brightness-110 disabled:opacity-50 transition-all shadow-md text-center"><Send size={18} /></button>
            </form>
          </div>
        )}
      </div>

      {/* Mobile Drawer */}
      <div className={`fixed inset-0 z-[100] transition-transform duration-500 ${isMenuOpen ? 'translate-x-0' : (isArabic ? 'translate-x-full' : '-translate-x-full')}`}>
        <div className="absolute inset-0 bg-black/90" onClick={() => setIsMenuOpen(false)}></div>
        <div className={`absolute top-0 ${isArabic ? 'right-0' : 'left-0'} h-full w-4/5 max-w-xs bg-[#110B09] p-8 shadow-2xl`}>
          <div className="flex justify-between items-center mb-12 text-start">
            <img src={LOGO_SRC} alt="Logo" className="h-16 mx-auto" />
            <button onClick={() => setIsMenuOpen(false)} className="text-[#C5A059]"><X size={32} /></button>
          </div>
          <div className="flex flex-col gap-6 text-start">
            {Object.keys(ui.nav).map(k => (
              <a key={k} href={`#${k}`} onClick={() => setIsMenuOpen(false)} className="text-2xl font-bold hover:text-[#C5A059] border-b border-white/5 pb-4 uppercase text-start">{ui.nav[k]}</a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const SectionTitle = ({ children, subtitle }) => (
  <div className="text-center mb-16 px-4">
    <p className="text-[#C5A059] uppercase tracking-[0.3em] text-xs font-bold mb-3 text-center mx-auto">{subtitle}</p>
    <h2 className="text-3xl md:text-5xl font-bold text-white relative inline-block text-center mx-auto text-center">
      {children}
      <span className="block h-1 w-20 bg-[#C5A059] mx-auto mt-4 rounded-full shadow-[0_0_10px_#C5A059]"></span>
    </h2>
  </div>
);

export default App;