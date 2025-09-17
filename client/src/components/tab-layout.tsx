import { useState } from "react";
import TodayTab from "./tabs/today-tab";
import GiftShopTab from "./tabs/gift-shop-tab";
import ParentTab from "./tabs/parent-tab";

export default function TabLayout() {
  const [activeTab, setActiveTab] = useState("today");

  const tabs = [
    { id: "today", label: "Today", icon: "⭐" },
    { id: "gifts", label: "Gifts", icon: "🎁" },
    { id: "parent", label: "Parent", icon: "👨‍👩" }
  ];

  const renderActiveTab = () => {
    switch (activeTab) {
      case "today":
        return <TodayTab />;
      case "gifts":
        return <GiftShopTab />;
      case "parent":
        return <ParentTab />;
      default:
        return <TodayTab />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-50 to-blue-100 flex flex-col">
      {/* Header */}
      <header className="rainbow-gradient p-4 shadow-lg" data-testid="app-header">
        <div className="max-w-md mx-auto text-center">
          <h1 className="font-princess text-xl text-white text-on-rainbow">Star Collector</h1>
        </div>
      </header>

      {/* Tab Content */}
      <main className="flex-1 overflow-y-auto pb-20">
        {renderActiveTab()}
      </main>

      {/* Bottom Tab Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg">
        <div className="max-w-md mx-auto flex">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 py-3 px-4 text-center transition-colors ${
                activeTab === tab.id
                  ? "bg-purple-100 text-purple-600"
                  : "text-gray-500 hover:text-purple-500"
              }`}
              data-testid={`tab-${tab.id}`}
            >
              <div className="text-lg mb-1">{tab.icon}</div>
              <div className="text-xs font-modern font-medium">{tab.label}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}