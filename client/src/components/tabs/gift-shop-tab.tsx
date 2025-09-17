import { useQuery, useQueryClient } from "@tanstack/react-query";
import { type User, type Present, type DailyTask } from "@shared/schema";
import PresentShop from "../present-shop";
import PiggyBank from "../piggy-bank";

export default function GiftShopTab() {
  const queryClient = useQueryClient();
  
  const { data: user } = useQuery<User>({
    queryKey: ["/api/user"],
    queryFn: () => fetch("/api/user").then((res) => res.json()),
  });

  const { data: presents } = useQuery<Present[]>({
    queryKey: ["/api/presents"],
    queryFn: () => fetch("/api/presents").then((res) => res.json()),
  });

  const { data: tasks = [] } = useQuery<DailyTask[]>({
    queryKey: ["/api/tasks/today"],
    queryFn: () => fetch("/api/tasks/today").then((res) => res.json()),
  });

  if (!user || !presents || !tasks) {
    return (
      <div className="max-w-md mx-auto p-4">
        <div className="animate-pulse space-y-4">
          <div className="bg-gray-200 rounded-lg h-32"></div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-200 rounded-lg h-24"></div>
            <div className="bg-gray-200 rounded-lg h-24"></div>
            <div className="bg-gray-200 rounded-lg h-24"></div>
            <div className="bg-gray-200 rounded-lg h-24"></div>
          </div>
        </div>
      </div>
    );
  }

  const handlePurchase = () => {
    // Trigger a refetch of user data after purchase
    queryClient.invalidateQueries({ queryKey: ["/api/user"] });
    queryClient.invalidateQueries({ queryKey: ["/api/tasks/today"] });
  };

  const completedTasks = tasks.filter(task => task.completed);
  const todayStars = completedTasks.reduce((sum, task) => sum + task.stars, 0);
  const maxStars = tasks.reduce((sum, task) => sum + task.stars, 0);
  const progressPercentage = maxStars > 0 ? (todayStars / maxStars) * 100 : 0;

  return (
    <div className="max-w-md mx-auto p-4 space-y-4">
      {/* Star Bank at top */}
      <PiggyBank 
        totalStars={user.totalStars}
        allTimeStars={user.allTimeStars}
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
    </div>
  );
}