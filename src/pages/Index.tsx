import { BusinessCard } from "@/components/BusinessCard";
import { UpcomingAppointment } from "@/components/UpcomingAppointment";
import { HomeNavigation } from "@/components/HomeNavigation";

const Index = () => {
  const businesses = [
    {
      id: "crown-your-mane",
      name: "Crown Your Mane",
      rating: 4.6,
      reviewCount: 1404,
      location: "Lusaka Central, Lusaka",
      category: "Hair Salon",
      image: "https://insights.ibx.com/wp-content/uploads/2023/06/kym-barbershop.jpg"
    },
    {
      id: "afropologie",
      name: "Afropologie",
      rating: 4.5,
      reviewCount: 926,
      location: "Mass Media, Lusaka",
      category: "Beauty Salon",
      image: "https://cdn.prod.website-files.com/644a9d9ce529ef8812f82a28/647fb85c69e95444243ef9bd_Henley%27s%20Gentlemen%27s%20Grooming%20-%20Barbershop%20and%20Mens%20Grooming.webp"
    },
    {
      id: "afropologie4",
      name: "Afropologie4",
      rating: 4.5,
      reviewCount: 926,
      location: "Mass Media, Lusaka",
      category: "Beauty Salon",
      image: "https://cdn.prod.website-files.com/644a9d9ce529ef8812f82a28/647fb85c69e95444243ef9bd_Henley%27s%20Gentlemen%27s%20Grooming%20-%20Barbershop%20and%20Mens%20Grooming.webp"
    }
  ];

  const newBusinesses = [
    {
      id: "spa-cargo-88",
      name: "The Spa at Cargo 88",
      rating: 4.8,
      reviewCount: 264,
      location: "Munali, Lusaka",
      category: "Nails",
      image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/17/9e/13/b6/barbershop-main-entrance.jpg?w=1200&h=-1&s=1"
    },
    {
      id: "juvenex-beauty",
      name: "Juvenex Beauty Services",
      rating: 4.8,
      reviewCount: 33,
      location: "Olympia Park, Lusaka",
      category: "Beauty Salon",
      image: "https://static01.nyt.com/images/2016/01/03/travel/03DOMINICAN1/03DOMINICAN1-articleLarge.jpg?quality=75&auto=webp&disable=upscale"
    }
  ];

  const trendingBusinesses = [
    {
      id: "pamper-haven",
      name: "Pamper Haven",
      rating: 4.7,
      reviewCount: 168,
      location: "Harare Central, Harare",
      category: "Spa & sauna",
      image: "https://www.surepassbeauty.co.uk/wp-content/uploads/Expert_Nail_Technician.jpg"
    },
    {
      id: "alyasmin-30",
      name: "AlYasmin 30 Degrees",
      rating: 4.8,
      reviewCount: 9684,
      location: "Riyadh, Riyadh",
      category: "Barber",
      image: "https://s.abcnews.com/images/US/salon-02-as-ht-200523_hpMain_2.jpg"
    }
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="p-4">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-foreground mb-2">
            Hey, MARCUS
          </h1>
        </div>

        {/* Upcoming Appointment */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-foreground mb-3">Upcoming</h2>
          <UpcomingAppointment
            businessName="Crown Your Mane"
            serviceName="Crown Your Mane"
            time="Today at 9:00 am"
            duration="2 hrs, 30 mins"
            price="ZMK 200"
            serviceType="Two Strand Twists"
            image="https://i.ytimg.com/vi/ODg3tsAJzws/maxresdefault.jpg"
            hoursUntil={3}
          />
        </div>

        {/* Recently Viewed */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-foreground mb-3">Recently viewed</h2>
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {businesses.map((business) => (
              <div className="min-w-[180px] max-w-[200px] flex-shrink-0" key={business.id}>
                <BusinessCard {...business} />
              </div>
            ))}
          </div>
        </div>

        {/* New to Fresha */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-foreground mb-3">New to Appora</h2>
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {newBusinesses.map((business) => (
              <div className="min-w-[180px] max-w-[200px] flex-shrink-0" key={business.id}>
                <BusinessCard {...business} />
              </div>
            ))}
          </div>
        </div>

        {/* Trending */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-foreground mb-3">Trending</h2>
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {trendingBusinesses.map((business) => (
              <div className="min-w-[180px] max-w-[200px] flex-shrink-0" key={business.id}>
                <BusinessCard {...business} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <HomeNavigation />
    </div>
  );
};

export default Index;
