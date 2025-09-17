import { DailyTask } from "@shared/schema";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface TaskConfig {
  emoji: string;
  title: string;
  subtitle: string;
  gradient: string;
  border: string;
  isBonus?: boolean;
}

interface TaskItemProps {
  task: DailyTask;
  config: TaskConfig;
  onComplete: (taskType: string) => void;
}

export default function TaskItem({ task, config, onComplete }: TaskItemProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const toggleMutation = useMutation({
    mutationFn: () => apiRequest("PATCH", `/api/tasks/${task.id}/toggle`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks/today"] });
      queryClient.invalidateQueries({ queryKey: ["/api/user"] });
      
      if (!task.completed) {
        onComplete(task.taskType);
        toast({
          title: "⭐ Great job!",
          description: `You earned ${task.stars} star${task.stars > 1 ? 's' : ''}!`,
        });
      }
    },
    onError: () => {
      toast({
        title: "Oops!",
        description: "Something went wrong. Try again!",
        variant: "destructive",
      });
    },
  });

  const handleClick = () => {
    toggleMutation.mutate();
  };

  return (
    <div 
      className={`task-item bg-gradient-to-r ${config.gradient} rounded-3xl p-5 border-3 ${config.border} cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-2xl ${
        task.completed ? 'task-completed shadow-xl' : 'wiggle-hover'
      } ${config.isBonus ? 'border-4 border-yellow-300 relative overflow-hidden' : ''}`}
      onClick={handleClick}
      data-testid={`task-${task.taskType}`}
    >
      {config.isBonus && (
        <div className="absolute top-0 right-0 bg-yellow-400 text-pink-600 px-3 py-1 rounded-bl-xl font-bold text-sm">
          BONUS! ⭐⭐
        </div>
      )}
      
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-lg border-4 border-white/50">
            <span className="text-4xl">{config.emoji}</span>
          </div>
          <div>
            <h4 className="font-modern font-bold text-white text-lg">{config.title}</h4>
            <p className="font-modern text-white/80 text-sm">{config.subtitle}</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-yellow-300 text-xl">
            {task.stars > 1 ? '⭐⭐' : '⭐'}
          </span>
          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center cursor-pointer shadow-lg border-2 border-yellow-300 transition-all duration-300 hover:scale-110">
            <span className="text-2xl" data-testid={`checkbox-${task.taskType}`}>
              {task.completed ? '✅' : '⭐'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
