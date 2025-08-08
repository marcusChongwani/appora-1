import { useState } from "react";
import { ServiceCard } from "@/components/ServiceCard";

interface Service {
  id: string;
  title: string;
  duration: number;
  price: number;
  description: string;
}

interface ServiceCategory {
  id: string;
  name: string;
  services: Service[];
}

interface ServiceSectionProps {
  serviceCategories: ServiceCategory[];
  onServiceSelect?: (serviceId: string) => void;
  showBookButton?: boolean;
  selectedServices?: string[];
  onToggleService?: (serviceId: string) => void;
  isBusinessDetailsPage?: boolean;
}

const categories = [
  { id: "all", name: "All" },
];

export const ServiceSection = ({ 
  serviceCategories, 
  onServiceSelect, 
  showBookButton = true,
  selectedServices = [],
  onToggleService,
  isBusinessDetailsPage = false
}: ServiceSectionProps) => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [showAllServices, setShowAllServices] = useState(false);

  // Create combined categories array
  const allCategories = [
    ...categories,
    ...serviceCategories.map(cat => ({ id: cat.id, name: cat.name }))
  ];

  const handleCategoryChange = (categoryId: string) => {
    setActiveCategory(categoryId);
  };

  const handleShowAllServices = () => {
    setShowAllServices(true);
  };

  // Get the first category for initial display
  const firstCategory = serviceCategories[0];
  const initialServices = firstCategory ? firstCategory.services.slice(0, 4) : [];

  return (
    <div className="bg-background">
      <h2 className="text-lg font-semibold text-foreground mb-4">Services</h2>

      {/* Service Categories - always visible */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-6 scrollbar-hide">
        {allCategories.map((category) => (
          <button
            key={category.id}
            onClick={() => handleCategoryChange(category.id)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 ease-out transform ${
              activeCategory === category.id
                ? 'bg-foreground text-background scale-105 shadow-lg'
                : 'text-muted-foreground bg-transparent hover:bg-muted/50 hover:scale-102'
            }`}
          >
            {category.name}
          </button>
        ))}
      </div>

      {/* Services Content */}
      <div className="transition-all duration-500 ease-out">
        {showAllServices ? (
          // Expanded mode
          activeCategory === "all" ? (
            // Show all services grouped by categories
            <div className="space-y-8">
              {serviceCategories.map((category) => (
                <div 
                  key={category.id} 
                  id={`category-${category.id}`} 
                  className="scroll-mt-4 animate-fade-in"
                >
                  <h3 className="text-md font-medium text-foreground mb-4 uppercase tracking-wide opacity-80">
                    {category.name}
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    {category.services.map((service) => (
                      <div 
                        key={service.id}
                        className="transition-all duration-300 ease-out hover:scale-105"
                      >
                        <ServiceCard
                          title={service.title}
                          duration={`${Math.floor(service.duration / 60)} hrs, ${service.duration % 60} mins`}
                          price={service.price.toString()}
                          description={service.description}
                          onBook={showBookButton ? () => onServiceSelect?.(service.id) : undefined}
                          isSelected={selectedServices.includes(service.id)}
                          onToggle={onToggleService ? () => onToggleService(service.id) : undefined}
                          isBusinessDetailsPage={isBusinessDetailsPage}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            // Show services for specific category
            <div className="animate-fade-in">
              {(() => {
                const selectedCategoryData = serviceCategories.find(cat => cat.id === activeCategory);
                if (!selectedCategoryData) return null;
                
                return (
                  <div id={`category-${activeCategory}`} className="scroll-mt-4">
                    <div className="grid grid-cols-2 gap-3">
                      {selectedCategoryData.services.map((service) => (
                        <div 
                          key={service.id}
                          className="transition-all duration-300 ease-out hover:scale-105"
                        >
                          <ServiceCard
                            title={service.title}
                            duration={`${Math.floor(service.duration / 60)} hrs, ${service.duration % 60} mins`}
                            price={service.price.toString()}
                            description={service.description}
                            onBook={showBookButton ? () => onServiceSelect?.(service.id) : undefined}
                            isSelected={selectedServices.includes(service.id)}
                            onToggle={onToggleService ? () => onToggleService(service.id) : undefined}
                            isBusinessDetailsPage={isBusinessDetailsPage}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })()}
            </div>
          )
        ) : (
          // Collapsed mode
          <div className="animate-fade-in">
            {(() => {
              const categoryToShow = activeCategory === "all"
                ? serviceCategories[0]
                : serviceCategories.find(cat => cat.id === activeCategory) || serviceCategories[0];
              if (!categoryToShow) return null;

              const servicesToShow = categoryToShow.services.slice(0, 4);

              return (
                <div id={`category-${categoryToShow.id}`} className="scroll-mt-4 space-y-4">
                  <h3 className="text-md font-medium text-foreground mb-4 uppercase tracking-wide opacity-80">
                    {categoryToShow.name}
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    {servicesToShow.map((service) => (
                      <div
                        key={service.id}
                        className="transition-all duration-300 ease-out hover:scale-105"
                      >
                        <ServiceCard
                          title={service.title}
                          duration={`${Math.floor(service.duration / 60)} hrs, ${service.duration % 60} mins`}
                          price={service.price.toString()}
                          description={service.description}
                          onBook={showBookButton ? () => onServiceSelect?.(service.id) : undefined}
                          isSelected={selectedServices.includes(service.id)}
                          onToggle={onToggleService ? () => onToggleService(service.id) : undefined}
                          isBusinessDetailsPage={isBusinessDetailsPage}
                        />
                      </div>
                    ))}
                  </div>

                  {/* Show All Services Button */}
                  <div className="pt-4">
                    <button
                      onClick={handleShowAllServices}
                      className="px-6 py-3 bg-white w-full text-primary border rounded-lg font-medium hover:bg-primary/90 transition-colors"
                    >
                      Show All Services
                    </button>
                  </div>
                </div>
              );
            })()}
          </div>
        )}
      </div>
    </div>
  );
};