import { Button } from "@/components/ui/button";
interface Tab {
  id: string;
  label: string;
}
interface TabNavigationProps {
  tabs: Tab[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
}
export const TabNavigation = ({
  tabs,
  activeTab,
  onTabChange
}: TabNavigationProps) => {
  return (
    <div className="sticky top-0 z-10 bg-background border-b border-border">
      <div className="flex overflow-x-auto scrollbar-hide">
        {tabs.map((tab) => (
          <Button
            key={tab.id}
            variant={activeTab === tab.id ? "default" : "ghost"}
            className="flex-shrink-0 rounded-none border-none h-12"
            onClick={() => onTabChange(tab.id)}
          >
            {tab.label}
          </Button>
        ))}
      </div>
    </div>
  );
};