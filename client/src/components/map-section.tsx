import {
    Search,
    SlidersHorizontal,
    Home as HomeIcon,
    DollarSign,
    Share2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function MapSection() {
    return (
        <div className="relative bg-gray-50">
            {/* Map Background */}
            <div className="h-[400px] relative overflow-hidden">
                {/* <img
                    src={exampleImage}
                    alt="Map with properties"
                    className="w-full h-full object-cover"
                /> */}

                {/* Property Cards on Map - positioned absolutely */}
                <div className="absolute top-12 left-12 bg-white rounded-lg shadow-lg p-4 max-w-xs">
                    <img
                        src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&h=250&fit=crop"
                        alt="Beach Front Apartment"
                        className="w-full h-32 object-cover rounded-lg mb-3"
                    />
                    <h3 className="font-semibold text-sm mb-1">
                        Beach Front Apartment
                    </h3>
                    <p className="text-xs text-gray-500 mb-2">
                        2186 Sycamore Street, Macon, GA
                    </p>
                    <div className="flex items-center justify-between">
                        <span className="text-blue-600 font-semibold">
                            $2,652
                        </span>
                        <span className="text-xs text-gray-400">/month</span>
                    </div>
                </div>
            </div>

            {/* Search Filters Bar */}
            <div className="container mx-auto px-4 -mt-8 relative z-10">
                <div className="bg-white rounded-lg shadow-lg p-4">
                    <div className="flex items-center gap-3 flex-wrap">
                        <div className="flex-1 min-w-[200px]">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                                <Input
                                    placeholder="Enter an address, neighborhood, city, or ZIP code"
                                    className="pl-10"
                                />
                            </div>
                        </div>

                        <Button variant="outline" size="sm">
                            <SlidersHorizontal className="w-4 h-4 mr-2" />
                            More
                        </Button>

                        <Button variant="outline" size="sm">
                            <HomeIcon className="w-4 h-4 mr-2" />
                            Rent
                        </Button>

                        <Button variant="outline" size="sm">
                            <DollarSign className="w-4 h-4 mr-2" />
                            Sell
                        </Button>

                        <Button variant="outline" size="sm">
                            <Share2 className="w-4 h-4 mr-2" />
                            Share
                        </Button>

                        <Button variant="outline" size="sm">
                            Advanced
                        </Button>

                        <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                            <Search className="w-4 h-4 mr-2" />
                            Search
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
