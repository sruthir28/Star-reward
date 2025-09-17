interface PiggyBankProps {
  totalStars: number;
  allTimeStars: number;
  todayStars: number;
  maxStars: number;
  progressPercentage: number;
}

export default function PiggyBank({ totalStars, allTimeStars, todayStars, maxStars, progressPercentage }: PiggyBankProps) {
  return (
    <section className="bg-gradient-to-br from-purple-400 to-pink-500 rounded-3xl p-6 shadow-xl text-white" data-testid="piggy-bank">
      <div className="text-center">
        <h3 className="font-princess text-xl mb-4">⭐ Star Bank 🦄</h3>
        
        {/* Simple Bank Visual */}
        <div className="relative w-20 h-20 mx-auto mb-4">
          <div className="w-full h-full rounded-full border-2 border-white shadow-md bg-gradient-to-br from-purple-200 to-pink-300 flex items-center justify-center">
            <span className="font-bold text-lg text-purple-700" data-testid="today-stars">{todayStars}</span>
          </div>
        </div>

        <div className="bg-white/20 rounded-xl p-3 backdrop-blur-sm">
          <p className="text-sm mb-2">
            Today: <span className="text-yellow-300 font-bold">{todayStars}</span>/{maxStars}
          </p>
          
          {/* Simple Rainbow Progress Bar */}
          <div className="w-full bg-white/30 rounded-full h-2 mb-2">
            <div 
              className="rainbow-gradient h-2 rounded-full transition-all duration-500" 
              style={{ width: `${Math.min(progressPercentage, 100)}%` }}
              data-testid="progress-bar"
            />
          </div>
          
          <p className="text-sm">
            Available: <span className="font-bold text-yellow-300" data-testid="bank-total">{totalStars}</span>
          </p>
          <p className="text-xs mt-1">
            All-Time: <span className="font-bold text-green-300" data-testid="bank-alltime">{allTimeStars}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
