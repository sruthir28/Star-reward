import { Present } from "@shared/schema";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface PresentShopProps {
  presents: Present[];
  userStars: number;
  onPurchase: () => void;
}

export default function PresentShop({ presents, userStars, onPurchase }: PresentShopProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const purchaseMutation = useMutation({
    mutationFn: (present: Present) => 
      apiRequest("POST", "/api/purchase", {
        userId: "default-user",
        presentId: present.id,
        starsCost: present.cost
      }),
    onSuccess: (_, present) => {
      queryClient.invalidateQueries({ queryKey: ["/api/user"] });
      onPurchase();
      
      toast({
        title: "🎁 Present purchased!",
        description: `You got ${present.name}! Enjoy your reward!`,
      });
    },
    onError: (error: any) => {
      const message = error.message.includes("Not enough stars") 
        ? "You need more stars for this present!"
        : "Something went wrong. Try again!";
      
      toast({
        title: "Oops!",
        description: message,
        variant: "destructive",
      });
    },
  });

  const handlePurchase = (present: Present) => {
    if (userStars < present.cost) {
      toast({
        title: "Not enough stars!",
        description: `You need ${present.cost - userStars} more stars for this present.`,
        variant: "destructive",
      });
      return;
    }
    
    purchaseMutation.mutate(present);
  };

  const getButtonColor = (cost: number) => {
    if (userStars >= cost) {
      return "bg-white hover:bg-gray-100";
    }
    return "bg-gray-300 cursor-not-allowed";
  };

  const getTextColor = (gradient: string) => {
    if (gradient.includes("purple")) return "text-purple-600";
    if (gradient.includes("green")) return "text-green-600";
    if (gradient.includes("orange")) return "text-orange-600";
    if (gradient.includes("blue")) return "text-blue-600";
    return "text-gray-600";
  };

  const gradients = [
    "from-purple-400 to-purple-600",
    "from-green-400 to-green-600", 
    "from-orange-400 to-orange-600",
    "from-blue-400 to-blue-600",
    "from-red-400 to-red-600",
    "from-indigo-400 to-indigo-600"
  ];

  const borders = [
    "border-purple-300",
    "border-green-300",
    "border-orange-300", 
    "border-blue-300",
    "border-red-300",
    "border-indigo-300"
  ];

  return (
    <section className="bg-white rounded-3xl p-6 shadow-xl" data-testid="present-shop">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-princess text-xl text-purple-600">🎁 Present Shop 🛍️</h3>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {presents.slice(0, 6).map((present, index) => {
          const gradient = gradients[index % gradients.length];
          const border = borders[index % borders.length];
          const textColor = getTextColor(gradient);
          
          return (
            <div 
              key={present.id} 
              className={`bg-gradient-to-br ${gradient} rounded-2xl p-4 text-white text-center border-2 ${border}`}
              data-testid={`present-${present.id}`}
            >
              <div className="text-3xl mb-3 drop-shadow-lg">{present.emoji}</div>
              <h4 className="font-bold text-sm mb-1">{present.name}</h4>
              <p className="text-xs mb-2">{present.cost} stars</p>
              <button 
                className={`${getButtonColor(present.cost)} ${textColor} px-4 py-2 rounded-full text-sm font-bold transition-all duration-300 hover:scale-105 shadow-lg`}
                onClick={() => handlePurchase(present)}
                disabled={userStars < present.cost || purchaseMutation.isPending}
                data-testid={`buy-${present.id}`}
              >
                {purchaseMutation.isPending ? "🎁 Buying..." : "🌟 Get It!"}
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
