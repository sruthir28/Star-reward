import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { type User, type DailyTask } from "@shared/schema";
import TaskItem from "../task-item";
import PiggyBank from "../piggy-bank";
import CelebrationModal from "../celebration-modal";

const dailyQuotes = [
  {
    quote: "You are braver than you believe, stronger than you seem, and smarter than you think!",
    character: "Pooh Bear"
  },
  {
    quote: "The very things that make you different are what make you special!",
    character: "Peppa Pig"
  },
  {
    quote: "You can do anything if you just believe in yourself!",
    character: "Bluey"
  },
  {
    quote: "Being kind is like magic - it makes everything better!",
    character: "Gabby"
  },
  {
    quote: "Smart girls ask questions, and you ask the BEST questions!",
    character: "Princess Elsa"
  },
  {
    quote: "Your smile can change the world, so keep smiling beautiful!",
    character: "Moana"
  },
  {
    quote: "Strong hearts make strong minds, and yours is the strongest!",
    character: "Mulan"
  }
];

export default function TodayTab() {
  const [lastCompletedTask, setLastCompletedTask] = useState("");
  const [showCelebration, setShowCelebration] = useState(false);
  const [todaysQuote, setTodaysQuote] = useState(dailyQuotes[0]);

  const { data: user } = useQuery<User>({
    queryKey: ["/api/user"],
    queryFn: () => fetch("/api/user").then((res) => res.json()),
  });

  const { data: tasks } = useQuery<DailyTask[]>({
    queryKey: ["/api/tasks/today"],
    queryFn: () => fetch("/api/tasks/today").then((res) => res.json()),
  });

  // Set daily quote based on day of year
  useEffect(() => {
    const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / (1000 * 60 * 60 * 24));
    const quoteIndex = dayOfYear % dailyQuotes.length;
    setTodaysQuote(dailyQuotes[quoteIndex]);
  }, []);

  const handleTaskComplete = (taskType: string) => {
    setLastCompletedTask(taskType);
    setShowCelebration(true);
  };

  if (!user || !tasks) {
    return (
      <div className="max-w-md mx-auto p-4">
        <div className="animate-pulse space-y-4">
          <div className="bg-gray-200 rounded-lg h-32"></div>
          <div className="bg-gray-200 rounded-lg h-24"></div>
          <div className="bg-gray-200 rounded-lg h-24"></div>
        </div>
      </div>
    );
  }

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

  return (
    <div className="max-w-md mx-auto p-4 space-y-4">
      {/* Welcome & Quote Section */}
      <section className="bg-white rounded-2xl p-4 shadow-lg border-2 border-purple-300" data-testid="welcome-section">
        <div className="text-center mb-4">
          <h2 className="font-princess text-lg text-purple-600 mb-1">Princess!</h2>
          <p className="text-gray-600 text-sm font-comic-neue">Let's collect stars today!</p>
        </div>
        
        {/* Daily Empowering Quote */}
        <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-xl p-4 border border-pink-200">
          <div className="text-center">
            <p className="font-comic-neue text-purple-700 text-sm leading-relaxed mb-2">
              "{todaysQuote.quote}"
            </p>
            <p className="text-pink-500 text-xs font-medium">- {todaysQuote.character}</p>
          </div>
        </div>

        {/* You Are Amazing Section */}
        <div className="mt-4 text-center">
          <p className="font-comic-neue text-gray-700 text-sm">
            You are <span className="text-pink-500 font-semibold">strong</span>, {" "}
            <span className="text-purple-500 font-semibold">smart</span>, {" "}
            <span className="text-blue-500 font-semibold">beautiful</span>, and {" "}
            <span className="text-green-500 font-semibold">kind</span>!
          </p>
        </div>
      </section>

      {/* Star Bank */}
      <PiggyBank 
        totalStars={user.totalStars}
        allTimeStars={user.allTimeStars}
        todayStars={todayStars}
        maxStars={maxStars}
        progressPercentage={progressPercentage}
      />

      {/* Daily Tasks */}
      <section className="bg-white rounded-2xl p-4 shadow-lg border-2 border-blue-300" data-testid="tasks-section">
        <h3 className="font-princess text-lg text-blue-600 mb-4 text-center">Today's Good Deeds</h3>
        <div className="space-y-3">
          {tasks.map((task) => (
            <TaskItem
              key={task.taskType}
              task={task}
              config={taskConfig[task.taskType as keyof typeof taskConfig]}
              onComplete={handleTaskComplete}
            />
          ))}
        </div>
      </section>

      {/* Celebration Modal */}
      <CelebrationModal 
        isOpen={showCelebration}
        onClose={() => setShowCelebration(false)}
        taskType={lastCompletedTask}
      />
    </div>
  );
}