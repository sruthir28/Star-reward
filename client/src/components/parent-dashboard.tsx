import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface ParentDashboardProps {
  weeklyStars: number;
  allTimeStars: number;
  onReset: () => void;
}

export default function ParentDashboard({ weeklyStars, allTimeStars, onReset }: ParentDashboardProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const resetMutation = useMutation({
    mutationFn: () => apiRequest("POST", "/api/tasks/reset"),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks/today"] });
      queryClient.invalidateQueries({ queryKey: ["/api/user"] });
      onReset();
      
      toast({
        title: "Day reset!",
        description: "All tasks have been reset for a new day.",
      });
    },
    onError: () => {
      toast({
        title: "Reset failed",
        description: "Something went wrong. Try again!",
        variant: "destructive",
      });
    },
  });

  const handleReset = () => {
    resetMutation.mutate();
  };

  return (
    <section className="bg-gray-800 rounded-3xl p-6 shadow-xl text-white" data-testid="parent-dashboard">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-modern text-lg">⚙️ Parent Dashboard</h3>
        <button 
          className="bg-pink-500 text-white px-4 py-2 rounded-full text-sm font-bold hover:bg-pink-600 transition-colors disabled:opacity-50"
          onClick={handleReset}
          disabled={resetMutation.isPending}
          data-testid="reset-day-button"
        >
          {resetMutation.isPending ? "Resetting..." : "Reset Day"}
        </button>
      </div>
      
      <div className="grid grid-cols-2 gap-4 text-center">
        <div className="bg-gray-700 rounded-xl p-3">
          <p className="text-xs text-gray-300 mb-1">This Week</p>
          <p className="text-xl font-bold text-yellow-400" data-testid="weekly-stars">{weeklyStars}</p>
        </div>
        <div className="bg-gray-700 rounded-xl p-3">
          <p className="text-xs text-gray-300 mb-1">Total Ever</p>
          <p className="text-xl font-bold text-yellow-400" data-testid="alltime-stars">{allTimeStars}</p>
        </div>
      </div>
      
      <div className="mt-4 pt-4 border-t border-gray-600">
        <p className="text-xs text-gray-400 text-center">Tap tasks to mark as complete • Reset daily at midnight</p>
      </div>
    </section>
  );
}
