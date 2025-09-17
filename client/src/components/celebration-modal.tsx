interface CelebrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  taskType: string;
}

export default function CelebrationModal({ isOpen, onClose, taskType }: CelebrationModalProps) {
  if (!isOpen) return null;

  const celebrations = {
    vegetables: "You're getting so strong! 💪",
    "brush-morning": "Your teeth are sparkling! ✨",
    "brush-night": "Ready for sweet dreams! 😴",
    learning: "You're so smart! 🧠",
    bedtime: "What a good girl! 😇",
    hugs: "Mama and Dada love your hugs! 💕"
  };

  const message = celebrations[taskType as keyof typeof celebrations] || "Great job being amazing!";

  return (
    <div 
      className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
      onClick={onClose}
      data-testid="celebration-modal"
    >
      <div 
        className="bg-white rounded-3xl p-8 text-center max-w-sm w-full relative overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute inset-0 rainbow-gradient opacity-20"></div>
        <div className="relative z-10">
          <div className="text-6xl mb-4 animate-bounce">⭐</div>
          <h2 className="font-princess text-2xl text-pink-500 mb-2">Great Job!</h2>
          <p className="text-gray-700 mb-4">{message}</p>
          
          {/* Animated celebration characters */}
          <div className="flex justify-center space-x-2 text-3xl mb-6">
            <span className="animate-bounce">🐷</span>
            <span className="animate-float">🦄</span>
            <span className="animate-wiggle">🎉</span>
          </div>
          
          <button 
            className="bg-pink-500 text-white px-8 py-3 rounded-full font-bold text-lg hover:bg-pink-600 transition-colors"
            onClick={onClose}
            data-testid="close-celebration"
          >
            Hooray! 🎉
          </button>
        </div>
      </div>
    </div>
  );
}
