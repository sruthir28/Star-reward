import { useQuery } from "@tanstack/react-query";
import { User, DailyTask, Present } from "@shared/schema";
import TaskItem from "@/components/task-item";
import PiggyBank from "@/components/piggy-bank";
import PresentShop from "@/components/present-shop";
import CelebrationModal from "@/components/celebration-modal";
import ParentDashboard from "@/components/parent-dashboard";
import { useState } from "react";

export default function Home() {
  const [showCelebration, setShowCelebration] = useState(false);
  const [lastCompletedTask, setLastCompletedTask] = useState<string>("");

  const { data: user, refetch: refetchUser } = useQuery<User>({
    queryKey: ["/api/user"],
  });

  const { data: tasks = [], refetch: refetchTasks } = useQuery<DailyTask[]>({
    queryKey: ["/api/tasks/today"],
  });

  const { data: presents = [] } = useQuery<Present[]>({
    queryKey: ["/api/presents"],
  });

  const handleTaskComplete = (taskType: string) => {
    setLastCompletedTask(taskType);
    setShowCelebration(true);
    refetchUser();
    refetchTasks();
  };

  const handlePurchase = () => {
    refetchUser();
  };

  const handleReset = () => {
    refetchUser();
    refetchTasks();
  };

  const completedTasks = tasks.filter(task => task.completed);
  const todayStars = completedTasks.reduce((sum, task) => sum + task.stars, 0);
  const maxStars = tasks.reduce((sum, task) => sum + task.stars, 0);
  const progressPercentage = maxStars > 0 ? (todayStars / maxStars) * 100 : 0;

  const taskConfig = {
    vegetables: {
      emoji: "🥕",
      title: "Eat Vegetables",
      subtitle: "Be strong like Bluey!",
      gradient: "from-green-400 to-emerald-500",
      border: "border-green-300"
    },
    "brush-morning": {
      emoji: "🪥",
      title: "Brush Teeth - Morning",
      subtitle: "Sparkly clean teeth!",
      gradient: "from-blue-400 to-sky-500",
      border: "border-blue-300"
    },
    "brush-night": {
      emoji: "🌙",
      title: "Brush Teeth - Night",
      subtitle: "Before bedtime!",
      gradient: "from-purple-400 to-violet-500",
      border: "border-purple-300"
    },
    learning: {
      emoji: "📚",
      title: "Learning Activity",
      subtitle: "Read, trace, color, or dance!",
      gradient: "from-orange-400 to-amber-500",
      border: "border-orange-300"
    },
    bedtime: {
      emoji: "😴",
      title: "Happy Bedtime",
      subtitle: "No crying at bedtime!",
      gradient: "from-indigo-400 to-purple-500",
      border: "border-indigo-300"
    },
    hugs: {
      emoji: "🤗",
      title: "Hugs & Smiles",
      subtitle: "For Mama and Dada!",
      gradient: "from-pink-400 to-rose-500",
      border: "border-yellow-300",
      isBonus: true
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🌟</div>
          <p className="text-xl font-semibold">Loading your star collector...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="rainbow-gradient p-4 shadow-lg" data-testid="app-header">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <div className="flex items-center">
            <div className="text-white">
              <h1 className="font-fredoka text-lg">Star Collector</h1>
            </div>
          </div>
          <div className="text-white text-right">
            <div className="flex items-center space-x-1">
              <span className="font-bold text-lg" data-testid="total-stars">{user.totalStars}</span>
              <span className="text-sm">stars</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-md mx-auto p-4 space-y-6">
        {/* Welcome Section */}
        <section className="bg-white rounded-2xl p-4 shadow-lg border-2 border-purple-300" data-testid="welcome-section">
          <div className="text-center">
            <h2 className="font-fredoka text-lg text-purple-500 mb-1">Princess!</h2>
            <p className="text-gray-600 text-sm">Let's collect stars today!</p>
          </div>
        </section>

        {/* Daily Tasks */}
        <section className="bg-white rounded-2xl p-4 shadow-lg" data-testid="daily-tasks">
          <div className="mb-4">
            <h3 className="font-fredoka text-lg text-blue-600">Today's Good Deeds</h3>
          </div>

          <div className="space-y-4">
            {tasks.map((task) => {
              const config = taskConfig[task.taskType as keyof typeof taskConfig];
              if (!config) return null;
              
              return (
                <TaskItem
                  key={task.id}
                  task={task}
                  config={config}
                  onComplete={handleTaskComplete}
                />
              );
            })}
          </div>
        </section>

        {/* Piggy Bank */}
        <PiggyBank
          totalStars={user.totalStars}
          todayStars={todayStars}
          maxStars={maxStars}
          progressPercentage={progressPercentage}
        />

        {/* Present Shop */}
        <PresentShop
          presents={presents}
          userStars={user.totalStars}
          onPurchase={handlePurchase}
        />

        {/* Simple Encouragement */}
        <section className="rainbow-gradient rounded-2xl p-4 shadow-lg text-white text-center" data-testid="encouragement-section">
          <h3 className="font-fredoka text-md mb-2">You're Amazing!</h3>
          <p className="text-sm">"Great job being such a good helper today!"</p>
        </section>

        {/* Parent Dashboard */}
        <ParentDashboard
          weeklyStars={user.weeklyStars}
          allTimeStars={user.allTimeStars}
          onReset={handleReset}
        />
      </main>

      {/* Celebration Modal */}
      <CelebrationModal
        isOpen={showCelebration}
        onClose={() => setShowCelebration(false)}
        taskType={lastCompletedTask}
      />
    </div>
  );
}
