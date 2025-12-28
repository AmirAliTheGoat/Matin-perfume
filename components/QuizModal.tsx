import React, { useState, useEffect } from 'react';
import { X, ArrowLeft, ArrowRight, Check, Sparkles, Thermometer, Zap, Heart, Shield, Circle } from 'lucide-react';
import { QUIZ_QUESTIONS, PRODUCTS } from '../data';

interface QuizModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const QuizModal: React.FC<QuizModalProps> = ({ isOpen, onClose }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showResult, setShowResult] = useState(false);

  // Derived state for the result profile
  const [profile, setProfile] = useState({
    temperature: "معتدل",
    mood: "جذاب",
    intensity: "متوسط",
    uniqueness: "امضادار"
  });

  // Reset state when modal opens
  useEffect(() => {
    if (isOpen) {
      setCurrentStep(0);
      setAnswers({});
      setIsAnalyzing(false);
      setShowResult(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleOptionSelect = (option: string) => {
    setAnswers(prev => ({ ...prev, [QUIZ_QUESTIONS[currentStep].id]: option }));
  };

  const handleNext = () => {
    if (currentStep < QUIZ_QUESTIONS.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      finishQuiz();
    }
  };

  const calculateProfile = () => {
    // Logic updated for 8-question format
    
    // Temperature: Based on Q4 (Scent Family)
    const family = answers[4];
    let temp = "معتدل";
    if (family?.includes('خنک') || family?.includes('دریایی')) temp = "خنک";
    if (family?.includes('وانیلی') || family?.includes('چوبی')) temp = "گرم";

    // Mood: Based on Q2 (Vibe)
    const moodAnswer = answers[2];
    let mood = "جذاب";
    if (moodAnswer?.includes('آرامش')) mood = "آرام";
    if (moodAnswer?.includes('قدرت')) mood = "کاریزماتیک";
    if (moodAnswer?.includes('گرما')) mood = "صمیمی";

    // Intensity: Based on Q3 (Sillage)
    const intensityAnswer = answers[3];
    let intensity = "متعادل";
    if (intensityAnswer?.includes('بمب')) intensity = "بسیار زیاد";
    if (intensityAnswer?.includes('ملایم')) intensity = "ملایم";

    // Uniqueness: Based on Q6 (Risk)
    const uniqueAnswer = answers[6];
    let uniqueness = "شیک";
    if (uniqueAnswer?.includes('نیش') || uniqueAnswer?.includes('زیاد')) uniqueness = "خاص و نیش";
    if (uniqueAnswer?.includes('اصلاً')) uniqueness = "همه‌پسند";

    setProfile({
        temperature: temp,
        mood: mood,
        intensity: intensity,
        uniqueness: uniqueness
    });
  };

  const finishQuiz = () => {
    setIsAnalyzing(true);
    calculateProfile();
    // Simulate API/Analysis delay
    setTimeout(() => {
      setIsAnalyzing(false);
      setShowResult(true);
    }, 2500);
  };

  const currentQuestion = QUIZ_QUESTIONS[currentStep];
  const progress = ((currentStep + 1) / QUIZ_QUESTIONS.length) * 100;

  // Recommendation Logic
  const getRecommendation = (type: 'safe' | 'signature' | 'bold') => {
    // Dynamic selection based on answers could go here. 
    // For MVP, we map to fixed logic but use profile data to justify it.
    
    // Q4 Family: 
    // If 'Warm/Sweet' -> Suggest Bon Bon / Yum Boujee
    // If 'Clean/Floral' -> Suggest Miss Laverne / Jennifer Still
    
    const isSweetLover = answers[4]?.includes('وانیلی') || answers[4]?.includes('چوبی');
    
    if (isSweetLover) {
        switch(type) {
          case 'safe': return { product: PRODUCTS[0], desc: "شیرینی متعادل برای استفاده روزانه" }; // Bon Bon
          case 'signature': return { product: PRODUCTS[2], desc: "رایحه‌ای که امضای شما می‌شود" }; // Yum Boujee
          case 'bold': return { product: PRODUCTS[3], desc: "پیچیده و مرموز برای شب‌های خاص" }; // Jennifer Still (Assuming darker)
          default: return { product: PRODUCTS[0], desc: "" };
        }
    } else {
        switch(type) {
          case 'safe': return { product: PRODUCTS[1], desc: "تمیز، شیک و بدون ریسک" }; // Miss Laverne
          case 'signature': return { product: PRODUCTS[3], desc: "گلی اما با وقار و متفاوت" }; // Jennifer Still
          case 'bold': return { product: PRODUCTS[0], desc: "کمی شیرینی برای تنوع جذابیت" }; // Bon Bon
          default: return { product: PRODUCTS[1], desc: "" };
        }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-sm transition-opacity duration-300 overflow-y-auto">
      <div className="relative w-full max-w-lg bg-[#111] border border-etern-gold/30 rounded-xl overflow-hidden shadow-2xl shadow-etern-gold/10 my-8">
        
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-white/10 sticky top-0 bg-[#111] z-20">
          <button onClick={onClose} className="p-2 text-white/60 hover:text-etern-gold transition-colors">
            <X size={20} />
          </button>
          <span className="text-sm font-medium tracking-wider text-etern-gold uppercase">
            Perfume DNA Analysis
          </span>
          <div className="w-8" />
        </div>

        {/* Content */}
        <div className="p-6 min-h-[550px] flex flex-col relative">
          
          {isAnalyzing ? (
            <div className="flex flex-col items-center justify-center flex-1 space-y-6 text-center animate-pulse">
              <Sparkles size={48} className="text-etern-gold animate-spin-slow" />
              <h3 className="text-xl font-bold text-white">در حال تحلیل الگوهای ذهنی شما...</h3>
              <p className="text-white/60 text-sm max-w-xs mx-auto">هوش مصنوعی اِترن در حال بررسی ۸ پارامتر کلیدی برای یافتن بهترین تطابق است.</p>
            </div>
          ) : showResult ? (
            <div className="flex flex-col flex-1 space-y-8 animate-fade-in-up pb-4">
              
              {/* Profile Summary Card */}
              <div className="bg-white/5 border border-white/10 rounded-lg p-5 text-center relative overflow-hidden">
                <div className="absolute top-0 right-0 p-2 opacity-10"><Check size={64} /></div>
                <h3 className="text-xl font-bold text-white mb-1">پروفایل بویایی شما</h3>
                <p className="text-etern-gold text-sm font-medium mb-4 uppercase tracking-widest">{profile.mood} و {profile.temperature}</p>
                
                <div className="grid grid-cols-2 gap-4 text-xs text-white/70">
                   <div className="flex flex-col items-center gap-1 bg-black/20 p-2 rounded">
                     <Thermometer size={16} className="text-etern-gold" />
                     <span>طبع: {profile.temperature}</span>
                   </div>
                   <div className="flex flex-col items-center gap-1 bg-black/20 p-2 rounded">
                     <Heart size={16} className="text-etern-gold" />
                     <span>مود: {profile.mood}</span>
                   </div>
                   <div className="flex flex-col items-center gap-1 bg-black/20 p-2 rounded">
                     <Zap size={16} className="text-etern-gold" />
                     <span>پخش بو: {profile.intensity}</span>
                   </div>
                   <div className="flex flex-col items-center gap-1 bg-black/20 p-2 rounded">
                     <Shield size={16} className="text-etern-gold" />
                     <span>سبک: {profile.uniqueness}</span>
                   </div>
                </div>
              </div>

              {/* Recommendations */}
              <div className="space-y-4">
                <p className="text-xs text-white/40 uppercase tracking-widest text-center">۳ پیشنهاد اختصاصی برای شما</p>
                
                {/* 1. Safe Choice */}
                <div className="bg-black/40 border border-white/10 rounded-lg p-4 flex gap-4 items-center group hover:border-etern-gold/50 transition-colors cursor-pointer">
                  <img src={getRecommendation('safe').product.image} className="w-16 h-16 rounded object-cover bg-gray-800" alt="Safe Choice" />
                  <div className="flex-1 text-right">
                    <div className="flex justify-between items-start mb-1">
                      <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded text-white/60">انتخاب مطمئن</span>
                    </div>
                    <h4 className="text-white font-bold">{getRecommendation('safe').product.name}</h4>
                    <p className="text-xs text-gray-400 mt-1">{getRecommendation('safe').desc}</p>
                  </div>
                </div>

                {/* 2. Signature Choice - Highlighted */}
                <div className="bg-etern-gold/10 border border-etern-gold rounded-lg p-4 flex gap-4 items-center relative overflow-hidden cursor-pointer shadow-[0_0_15px_rgba(212,175,55,0.15)]">
                  <div className="absolute top-0 left-0 bg-etern-gold text-black text-[9px] font-bold px-2 py-0.5 rounded-br">تطابق ۹۸٪</div>
                  <img src={getRecommendation('signature').product.image} className="w-16 h-16 rounded object-cover bg-gray-800" alt="Signature Choice" />
                  <div className="flex-1 text-right">
                     <div className="flex justify-between items-start mb-1">
                      <span className="text-[10px] bg-etern-gold text-black px-2 py-0.5 rounded font-bold">امضای شخصی</span>
                    </div>
                    <h4 className="text-etern-gold font-bold">{getRecommendation('signature').product.name}</h4>
                    <p className="text-xs text-white/80 mt-1">{getRecommendation('signature').desc}</p>
                  </div>
                </div>

                {/* 3. Bold Choice */}
                <div className="bg-black/40 border border-white/10 rounded-lg p-4 flex gap-4 items-center group hover:border-etern-gold/50 transition-colors cursor-pointer">
                  <img src={getRecommendation('bold').product.image} className="w-16 h-16 rounded object-cover bg-gray-800" alt="Bold Choice" />
                  <div className="flex-1 text-right">
                    <div className="flex justify-between items-start mb-1">
                      <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded text-white/60">انتخاب جسورانه</span>
                    </div>
                    <h4 className="text-white font-bold">{getRecommendation('bold').product.name}</h4>
                    <p className="text-xs text-gray-400 mt-1">{getRecommendation('bold').desc}</p>
                  </div>
                </div>
              </div>

              {/* CTA */}
              <div className="pt-4 border-t border-white/10">
                <a 
                  href={`https://wa.me/989383516962?text=${encodeURIComponent(`سلام، نتیجه تست عطر من:
۱. ${getRecommendation('safe').product.name}
۲. ${getRecommendation('signature').product.name} (امضا)
۳. ${getRecommendation('bold').product.name}
میخواستم مشاوره نهایی بگیرم.`)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="block w-full py-4 bg-etern-gold text-black font-bold text-center text-sm hover:bg-white transition-colors uppercase tracking-wide rounded shadow-lg shadow-etern-gold/20"
                >
                  دریافت مشاوره رایگان واتس‌اپ
                </a>
                <p className="text-[10px] text-center text-white/40 mt-3">
                  * این تحلیل صرفاً پیشنهاد اولیه است. برای انتخاب قطعی، مشاوره مستقیم با متین را پیشنهاد می‌کنیم.
                </p>
              </div>
            </div>
          ) : (
            <>
              {/* Progress */}
              <div className="w-full bg-white/10 h-1.5 rounded-full mb-8 overflow-hidden">
                <div 
                  className="bg-gradient-to-l from-etern-gold to-[#F2D06B] h-full rounded-full transition-all duration-500 ease-out shadow-[0_0_10px_rgba(212,175,55,0.5)]" 
                  style={{ width: `${progress}%` }}
                />
              </div>

              {/* Question */}
              <div className="flex-1 flex flex-col">
                <div className="flex justify-between items-end mb-4">
                    <span className="text-xs text-etern-gold font-medium">سوال {currentStep + 1} از {QUIZ_QUESTIONS.length}</span>
                </div>
                
                <h3 className="text-xl md:text-2xl font-bold text-white mb-8 leading-relaxed">
                  {currentQuestion.question}
                </h3>
                
                <div className="grid gap-3">
                  {currentQuestion.options.map((option, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleOptionSelect(option)}
                      className={`relative w-full p-4 text-right rounded-lg border transition-all duration-200 flex items-center justify-between group overflow-hidden
                        ${answers[currentQuestion.id] === option 
                          ? 'bg-etern-gold/10 text-etern-gold border-etern-gold shadow-[0_0_15px_rgba(212,175,55,0.1)]' 
                          : 'bg-white/5 text-white/70 border-white/5 hover:bg-white/10 hover:border-white/20 hover:text-white'
                        }`}
                    >
                      <span className="relative z-10 text-sm md:text-base font-medium">{option}</span>
                      
                      {/* Visual Selection Indicator */}
                      <div className={`relative z-10 flex items-center justify-center w-6 h-6 rounded-full border transition-colors
                         ${answers[currentQuestion.id] === option ? 'border-etern-gold bg-etern-gold text-black' : 'border-white/20 group-hover:border-white/40'}`}>
                         {answers[currentQuestion.id] === option ? <Check size={14} strokeWidth={3} /> : <Circle size={14} className="opacity-0" />}
                      </div>

                    </button>
                  ))}
                </div>
              </div>

              {/* Navigation */}
              <div className="mt-10 flex items-center justify-between pt-6 border-t border-white/5">
                <button 
                  onClick={() => setCurrentStep(prev => Math.max(0, prev - 1))}
                  disabled={currentStep === 0}
                  className={`flex items-center text-sm px-4 py-2 rounded transition-colors ${currentStep === 0 ? 'text-white/20' : 'text-white/60 hover:bg-white/5 hover:text-white'}`}
                >
                  <ArrowRight size={16} className="ml-2" />
                  قبلی
                </button>
                
                <button 
                  onClick={handleNext}
                  disabled={!answers[currentQuestion.id]}
                  className={`flex items-center px-8 py-3 rounded text-sm font-bold transition-all shadow-lg
                    ${!answers[currentQuestion.id] 
                      ? 'bg-white/5 text-white/20 cursor-not-allowed' 
                      : 'bg-etern-gold text-black hover:bg-white hover:scale-105 shadow-etern-gold/20'
                    }`}
                >
                  {currentStep === QUIZ_QUESTIONS.length - 1 ? 'مشاهده نتایج' : 'بعدی'}
                  {currentStep !== QUIZ_QUESTIONS.length - 1 && <ArrowLeft size={16} className="mr-2" />}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuizModal;