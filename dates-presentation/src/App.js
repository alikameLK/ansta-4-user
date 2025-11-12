import React, { useState } from 'react';
import './App.css';

function App() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "التمر",
      subtitle: "ثمرة مباركة وغذاء متكامل",
      content: "رحلة في عالم التمور وفوائدها العظيمة",
      gradient: "from-amber-600 via-yellow-600 to-orange-600",
      emoji: "🌴"
    },
    {
      title: "ما هو التمر؟",
      subtitle: "تعريف وأصل",
      content: [
        "🌴 التمر هو ثمرة شجرة النخيل",
        "📍 موطنه الأصلي: الشرق الأوسط وشمال أفريقيا",
        "⏳ يُزرع منذ أكثر من 6000 سنة",
        "🌍 يُعتبر من أقدم الفواكه المزروعة في العالم",
        "🏜️ يتحمل الظروف الصحراوية القاسية"
      ],
      gradient: "from-green-600 via-emerald-600 to-teal-600"
    },
    {
      title: "الفوائد الصحية",
      subtitle: "كنز من العناصر الغذائية",
      content: [
        "💪 مصدر طبيعي للطاقة الفورية",
        "🫀 يحسن صحة القلب والأوعية الدموية",
        "🦴 يقوي العظام بفضل المعادن",
        "🧠 يعزز وظائف الدماغ والذاكرة",
        "🛡️ يقوي جهاز المناعة",
        "🌿 غني بمضادات الأكسدة",
        "💊 يساعد في الوقاية من الأمراض المزمنة"
      ],
      gradient: "from-red-600 via-pink-600 to-rose-600"
    },
    {
      title: "القيمة الغذائية",
      subtitle: "لكل 100 جرام من التمر",
      content: [
        "⚡ السعرات الحرارية: 277 سعرة",
        "🍬 الكربوهيدرات: 75 جرام",
        "🥜 البروتين: 2 جرام",
        "🧈 الدهون: 0.2 جرام",
        "🌾 الألياف: 7 جرام",
        "🍌 البوتاسيوم: 696 ملجم",
        "🥛 الكالسيوم: 64 ملجم",
        "🩸 الحديد: 0.9 ملجم"
      ],
      gradient: "from-blue-600 via-indigo-600 to-purple-600"
    },
    {
      title: "أشهر أنواع التمور",
      subtitle: "تنوع رائع في الأصناف",
      content: [
        "👑 المجهول: ملك التمور، كبير الحجم وطري",
        "🍯 العجوة: تمر المدينة المنورة المبارك",
        "🌟 السكري: حلو المذاق وذهبي اللون",
        "💎 الخلاص: من أفخر التمور السعودية",
        "🎯 البرحي: طري وكراميلي المذاق",
        "✨ الصفاوي: أسود اللون وغني بالفوائد",
        "🏆 الخضري: مثالي للطبخ والحلويات"
      ],
      gradient: "from-yellow-600 via-amber-600 to-orange-600"
    },
    {
      title: "مراحل نضج التمر",
      subtitle: "من الطلع إلى التمر",
      content: [
        "🌸 الطلع: مرحلة التلقيح الأولى",
        "🟢 الخلال: التمر الأخضر الصلب",
        "🟡 البسر: بداية النضج واللون الأصفر",
        "🟠 الرطب: التمر الطري نصف الناضج",
        "🟤 التمر: المرحلة النهائية الناضجة تماماً"
      ],
      gradient: "from-lime-600 via-green-600 to-emerald-600"
    },
    {
      title: "التمر في التراث",
      subtitle: "مكانة عظيمة في الثقافة العربية",
      content: [
        "📖 ذُكر في القرآن الكريم أكثر من 20 مرة",
        "☪️ طعام الإفطار المفضل في رمضان",
        "🤝 رمز للكرم والضيافة العربية",
        "👶 يُستخدم في تحنيك المولود",
        "💍 يُقدم في المناسبات والأعراس",
        "🎁 هدية ثمينة ومحببة للجميع"
      ],
      gradient: "from-purple-600 via-violet-600 to-fuchsia-600"
    },
    {
      title: "استخدامات التمر",
      subtitle: "أكثر من مجرد وجبة خفيفة",
      content: [
        "🍽️ يؤكل طازجاً أو مجففاً",
        "🥤 يُصنع منه العصائر والمشروبات",
        "🍰 يدخل في صناعة الحلويات",
        "🍪 يُستخدم كبديل طبيعي للسكر",
        "🥗 يُضاف للسلطات والأطباق",
        "🍯 يُصنع منه دبس التمر",
        "☕ يُقدم مع القهوة العربية"
      ],
      gradient: "from-orange-600 via-red-600 to-pink-600"
    },
    {
      title: "نصائح التخزين",
      subtitle: "للحفاظ على جودة التمر",
      content: [
        "🌡️ يُحفظ في مكان بارد وجاف",
        "📦 يُخزن في وعاء محكم الإغلاق",
        "❄️ يمكن تجميده لمدة تصل لسنة",
        "🧊 الثلاجة تحافظ على نضارته",
        "🚫 يُبعد عن الرطوبة والحرارة",
        "⏰ يبقى صالحاً لعدة أشهر",
        "👀 يُفحص بانتظام للتأكد من جودته"
      ],
      gradient: "from-cyan-600 via-blue-600 to-indigo-600"
    },
    {
      title: "شكراً لكم",
      subtitle: "التمر... غذاء ودواء وبركة",
      content: "🌴 تمتعوا بفوائد هذه الثمرة المباركة 🌴",
      gradient: "from-amber-600 via-yellow-600 to-orange-600",
      emoji: "✨"
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const currentSlideData = slides[currentSlide];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center p-4" dir="rtl">
      <div className="w-full max-w-5xl">
        {/* Main Slide */}
        <div className={`relative bg-gradient-to-br ${currentSlideData.gradient} rounded-3xl shadow-2xl overflow-hidden transition-all duration-500 transform hover:scale-[1.02]`}>
          {/* Decorative Elements */}
          <div className="absolute top-0 left-0 w-full h-full opacity-10">
            <div className="absolute top-10 right-10 text-9xl">{currentSlideData.emoji || '🌴'}</div>
            <div className="absolute bottom-10 left-10 text-9xl opacity-50">{currentSlideData.emoji || '🌴'}</div>
          </div>

          {/* Content */}
          <div className="relative z-10 p-12 min-h-[600px] flex flex-col justify-center">
            {/* Title */}
            <h1 className="text-6xl md:text-7xl font-bold text-white mb-4 text-center drop-shadow-lg">
              {currentSlideData.title}
            </h1>

            {/* Subtitle */}
            <h2 className="text-3xl md:text-4xl text-white/90 mb-8 text-center font-light">
              {currentSlideData.subtitle}
            </h2>

            {/* Content */}
            <div className="text-white text-center">
              {Array.isArray(currentSlideData.content) ? (
                <ul className="space-y-4 text-right max-w-3xl mx-auto">
                  {currentSlideData.content.map((item, index) => (
                    <li
                      key={index}
                      className="text-xl md:text-2xl bg-white/10 backdrop-blur-sm rounded-xl p-4 transform transition-all duration-300 hover:bg-white/20 hover:scale-105"
                      style={{
                        animation: `slideIn 0.5s ease-out ${index * 0.1}s both`
                      }}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-2xl md:text-3xl font-light leading-relaxed">
                  {currentSlideData.content}
                </p>
              )}
            </div>
          </div>

          {/* Slide Number */}
          <div className="absolute top-6 left-6 bg-white/20 backdrop-blur-sm rounded-full px-6 py-3 text-white font-bold text-lg">
            {currentSlide + 1} / {slides.length}
          </div>
        </div>

        {/* Navigation Controls */}
        <div className="flex items-center justify-between mt-8 gap-4">
          {/* Previous Button */}
          <button
            onClick={prevSlide}
            className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white rounded-full p-4 transition-all duration-300 transform hover:scale-110 active:scale-95"
            aria-label="الشريحة السابقة"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Dots Navigation */}
          <div className="flex gap-2 flex-wrap justify-center">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`transition-all duration-300 rounded-full ${
                  currentSlide === index
                    ? 'bg-white w-12 h-3'
                    : 'bg-white/30 hover:bg-white/50 w-3 h-3'
                }`}
                aria-label={`الذهاب إلى الشريحة ${index + 1}`}
              />
            ))}
          </div>

          {/* Next Button */}
          <button
            onClick={nextSlide}
            className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white rounded-full p-4 transition-all duration-300 transform hover:scale-110 active:scale-95"
            aria-label="الشريحة التالية"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Keyboard Shortcuts Hint */}
        <div className="text-center mt-6 text-white/50 text-sm">
          استخدم الأسهم ← → للتنقل بين الشرائح
        </div>
      </div>

      {/* Keyboard Navigation */}
      <div
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
            e.key === 'ArrowLeft' ? nextSlide() : prevSlide();
          }
        }}
        className="fixed inset-0 pointer-events-none"
        aria-hidden="true"
      />
    </div>
  );
}

export default App;
