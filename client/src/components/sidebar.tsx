import { ChevronRight, ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const categories = [
    { name: "Apartment", count: 15 },
    { name: "Condo", count: 8 },
    { name: "Family House", count: 12 },
    { name: "Modern Villa", count: 6 },
    { name: "Town House", count: 10 },
];

const cities = [
    { name: "New York", count: 25 },
    { name: "Los Angeles", count: 18 },
    { name: "California", count: 22 },
    { name: "New York", count: 15 },
];

export function Sidebar() {
    const [currentSlide, setCurrentSlide] = useState(0);

    const featuredProperties = [
        {
            image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&h=250&fit=crop",
            title: "New Apartment Nice View",
            price: "$2,900/month",
        },
    ];

    return (
        <aside className="w-full lg:w-64 space-y-6">
            {/* Categories */}
            <div>
                <h3 className="font-semibold text-gray-900 mb-4">
                    Categories Property
                </h3>
                <div className="space-y-2">
                    {categories.map((category) => (
                        <button
                            key={category.name}
                            className="w-full flex items-center justify-between px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-md transition-colors"
                        >
                            <span>{category.name}</span>
                            <ChevronRight className="w-4 h-4" />
                        </button>
                    ))}
                </div>
            </div>

            {/* Cities */}
            <div>
                <h3 className="font-semibold text-gray-900 mb-4">Cities</h3>
                <div className="space-y-2">
                    {cities.map((city, index) => (
                        <button
                            key={`${city.name}-${index}`}
                            className="w-full flex items-center justify-between px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-md transition-colors"
                        >
                            <span>{city.name}</span>
                            <ChevronRight className="w-4 h-4" />
                        </button>
                    ))}
                </div>
            </div>

            {/* Featured Properties Carousel */}
            <div>
                <h3 className="font-semibold text-gray-900 mb-4">
                    Featured Properties
                </h3>
                <div className="relative bg-gray-900 rounded-lg overflow-hidden">
                    <img
                        src={featuredProperties[0].image}
                        alt={featuredProperties[0].title}
                        className="w-full h-48 object-cover opacity-90"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                    <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                        <h4 className="font-semibold mb-1">
                            {featuredProperties[0].title}
                        </h4>
                        <p className="text-sm">{featuredProperties[0].price}</p>
                    </div>

                    {/* Navigation Arrows */}
                    <div className="absolute bottom-4 right-4 flex gap-2">
                        <Button
                            size="icon"
                            variant="secondary"
                            className="h-6 w-6 rounded-full bg-white/20 hover:bg-white/30"
                            onClick={() =>
                                setCurrentSlide((prev) => Math.max(0, prev - 1))
                            }
                        >
                            <ChevronLeft className="h-3 w-3 text-white" />
                        </Button>
                        <Button
                            size="icon"
                            variant="secondary"
                            className="h-6 w-6 rounded-full bg-white/20 hover:bg-white/30"
                            onClick={() => setCurrentSlide((prev) => prev + 1)}
                        >
                            <ChevronRight className="h-3 w-3 text-white" />
                        </Button>
                    </div>

                    {/* Pagination Dots */}
                    <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex gap-1">
                        {[0, 1, 2, 3, 4].map((dot) => (
                            <div
                                key={dot}
                                className={`w-1.5 h-1.5 rounded-full ${
                                    dot === currentSlide
                                        ? "bg-white"
                                        : "bg-white/50"
                                }`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </aside>
    );
}
