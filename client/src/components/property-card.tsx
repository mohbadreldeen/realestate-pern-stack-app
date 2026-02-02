import { Bed, Bath, Maximize, Heart, Share2, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface PropertyCardProps {
    image: string;
    title: string;
    address: string;
    beds: number;
    baths: number;
    sqft: number;
    price: string;
    badge?: string;
    badgeVariant?: "default" | "destructive" | "secondary";
    featured?: boolean;
}

export function PropertyCard({
    image,
    title,
    address,
    beds,
    baths,
    sqft,
    price,
    badge,
    badgeVariant = "default",
    featured = false,
}: PropertyCardProps) {
    return (
        <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow group">
            {/* Image Container */}
            <div className="relative">
                <img
                    src={image}
                    alt={title}
                    className="w-full h-48 object-cover"
                />

                {/* Badges */}
                <div className="absolute top-3 left-3 flex gap-2">
                    {featured && (
                        <Badge className="bg-blue-600 text-white">
                            Featured
                        </Badge>
                    )}
                    {badge && (
                        <Badge
                            variant={
                                badgeVariant === "destructive"
                                    ? "destructive"
                                    : "default"
                            }
                        >
                            {badge}
                        </Badge>
                    )}
                </div>

                {/* Action Icons */}
                <div className="absolute top-3 right-3 flex gap-2">
                    <Button
                        size="icon"
                        variant="secondary"
                        className="h-8 w-8 rounded-full bg-white/90 hover:bg-white opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                        <Share2 className="h-4 w-4" />
                    </Button>
                    <Button
                        size="icon"
                        variant="secondary"
                        className="h-8 w-8 rounded-full bg-white/90 hover:bg-white opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                        <Heart className="h-4 w-4" />
                    </Button>
                    <Button
                        size="icon"
                        variant="secondary"
                        className="h-8 w-8 rounded-full bg-white/90 hover:bg-white opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                        <Plus className="h-4 w-4" />
                    </Button>
                </div>

                {/* User Avatar */}
                <div className="absolute bottom-3 right-3">
                    <div className="w-8 h-8 rounded-full bg-gray-300 border-2 border-white"></div>
                </div>
            </div>

            {/* Content */}
            <div className="p-4">
                <h3 className="font-semibold text-gray-900 mb-1">{title}</h3>
                <p className="text-sm text-gray-500 mb-3">{address}</p>

                {/* Property Stats */}
                <div className="flex items-center gap-4 mb-3 pb-3 border-b">
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                        <Bed className="w-4 h-4" />
                        <span>{beds}</span>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                        <Bath className="w-4 h-4" />
                        <span>{baths}</span>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                        <Maximize className="w-4 h-4" />
                        <span>{sqft} ft</span>
                    </div>
                </div>

                {/* Price and Actions */}
                <div className="flex items-center justify-between">
                    <div>
                        <span className="text-xl font-semibold text-blue-600">
                            {price}
                        </span>
                        <span className="text-sm text-gray-400">/month</span>
                    </div>
                    <div className="flex gap-1">
                        <Button size="icon" variant="ghost" className="h-8 w-8">
                            <Share2 className="h-4 w-4" />
                        </Button>
                        <Button size="icon" variant="ghost" className="h-8 w-8">
                            <Heart className="h-4 w-4" />
                        </Button>
                        <Button size="icon" variant="ghost" className="h-8 w-8">
                            <Plus className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
