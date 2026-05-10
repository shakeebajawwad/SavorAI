import * as React from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ChevronLeft, ChevronRight, Volume2, VolumeX, Play, Pause, Flame, Clock, CheckCircle2 } from "lucide-react";
import { Recipe } from "../types";
import { Button } from "./Button";
import { cn } from "../lib/utils";

interface CookingModeProps {
  recipe: Recipe;
  onClose: () => void;
}

export const CookingMode = ({ recipe, onClose }: CookingModeProps) => {
  const [currentStep, setCurrentStep] = React.useState(0);
  const [isSpeaking, setIsSpeaking] = React.useState(false);
  const [completedSteps, setCompletedSteps] = React.useState<number[]>([]);
  const speechRef = React.useRef<SpeechSynthesisUtterance | null>(null);

  const totalSteps = recipe.instructions.length;
  const progress = ((currentStep + 1) / totalSteps) * 100;

  React.useEffect(() => {
    return () => {
      window.speechSynthesis.cancel();
    };
  }, []);

  const speak = (text: string) => {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.9;
    utterance.pitch = 1.0;
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    speechRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  };

  const handleNext = () => {
    if (currentStep < totalSteps - 1) {
      const next = currentStep + 1;
      setCurrentStep(next);
      if (isSpeaking) speak(recipe.instructions[next]);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      const prev = currentStep - 1;
      setCurrentStep(prev);
      if (isSpeaking) speak(recipe.instructions[prev]);
    }
  };

  const toggleSpeech = () => {
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    } else {
      speak(recipe.instructions[currentStep]);
    }
  };

  const toggleStepComplete = (index: number) => {
    setCompletedSteps(prev => 
      prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
    );
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="fixed inset-0 z-[200] bg-brand-brown flex flex-col text-brand-cream overflow-hidden"
    >
      {/* Header */}
      <div className="p-6 flex items-center justify-between border-b border-brand-cream/10">
        <div className="flex items-center gap-4">
          <button onClick={onClose} className="p-2 rounded-full hover:bg-white/10 transition-colors">
            <X className="h-6 w-6" />
          </button>
          <div>
            <h2 className="text-xl editorial-title leading-tight">{recipe.title}</h2>
            <p className="text-[10px] uppercase font-bold tracking-widest text-brand-cream/60">Step {currentStep + 1} of {totalSteps}</p>
          </div>
        </div>
        <button 
          onClick={toggleSpeech}
          className={cn(
            "h-12 w-12 rounded-full flex items-center justify-center transition-all",
            isSpeaking ? "bg-brand-apricot text-white animate-pulse" : "bg-white/10 text-brand-cream hover:bg-white/20"
          )}
        >
          {isSpeaking ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
        </button>
      </div>

      {/* Progress Bar */}
      <div className="h-1.5 w-full bg-white/5">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          className="h-full bg-brand-apricot shadow-[0_0_15px_rgba(242,125,38,0.5)]"
        />
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-8 flex flex-col items-center justify-center text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            className="max-w-2xl space-y-8"
          >
            <div className="flex justify-center gap-8 text-[10px] uppercase font-black tracking-tighter text-brand-cream/40">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" /> {recipe.cookingTime}
              </div>
              <div className="flex items-center gap-2">
                <Flame className="h-4 w-4" /> {recipe.calories} kcal
              </div>
            </div>

            <h3 className="text-3xl sm:text-5xl editorial-title text-white leading-[1.1]">
              {recipe.instructions[currentStep]}
            </h3>

            {/* Beginner Hacks for this step */}
            {recipe.hacks && recipe.hacks.length > 0 && currentStep === 0 && (
              <div className="bg-brand-apricot/10 border border-brand-apricot/20 p-6 rounded-3xl text-left space-y-2">
                <span className="text-[10px] uppercase font-black text-brand-apricot tracking-widest">Beginner Hack</span>
                <p className="text-sm italic font-bold text-brand-cream/80">{recipe.hacks[0]}</p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <div className="p-8 bg-brand-brown/50 backdrop-blur-md border-t border-brand-cream/10">
        <div className="flex items-center justify-between max-w-2xl mx-auto gap-4">
          <Button 
            variant="ghost" 
            onClick={handlePrev} 
            disabled={currentStep === 0}
            className="flex-1 rounded-2xl h-16 border-brand-cream/10 text-brand-cream hover:bg-white/10"
          >
            <ChevronLeft className="h-6 w-6 mr-2" /> Previous
          </Button>
          
          <Button 
            variant="primary" 
            onClick={handleNext}
            disabled={currentStep === totalSteps - 1}
            className="flex-[2] rounded-2xl h-16 bg-brand-apricot hover:bg-brand-apricot/90 shadow-xl shadow-brand-apricot/20"
          >
            {currentStep === totalSteps - 1 ? (
              <span className="flex items-center gap-2"><CheckCircle2 className="h-6 w-6" /> Finish Meal</span>
            ) : (
              <span className="flex items-center gap-2">Next Step <ChevronRight className="h-6 w-6" /></span>
            )}
          </Button>
        </div>
      </div>
    </motion.div>
  );
};
