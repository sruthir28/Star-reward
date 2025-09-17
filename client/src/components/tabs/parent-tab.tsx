import { useQuery } from "@tanstack/react-query";
import { type User } from "@shared/schema";
import ParentDashboard from "../parent-dashboard";

export default function ParentTab() {
  const { data: user } = useQuery<User>({
    queryKey: ["/api/user"],
    queryFn: () => fetch("/api/user").then((res) => res.json()),
  });

  const handleReset = () => {
    // Reset handler
  };

  if (!user) {
    return (
      <div className="max-w-md mx-auto p-4">
        <div className="animate-pulse">
          <div className="bg-gray-200 rounded-lg h-32"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto p-4">
      <ParentDashboard 
        weeklyStars={user.weeklyStars}
        allTimeStars={user.allTimeStars}
        onReset={handleReset}
      />
    </div>
  );
}