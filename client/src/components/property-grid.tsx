import { PropertyCard } from "@/components/property-card";
import { LayoutGrid, List } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from "@/components/ui/pagination";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

const properties = [
    {
        image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&h=250&fit=crop",
        title: "New Cambridge Wheat",
        address: "22-106 4th and 5th Floors City, FL",
        beds: 3,
        baths: 2,
        sqft: 1200,
        price: "$2,200",
        featured: true,
        badge: "For Rent",
        badgeVariant: "default" as const,
    },
    {
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&h=250&fit=crop",
        title: "Harpagon Pool Apartment",
        address: "22 Reevroad and 5th Brooks City, FL",
        beds: 2,
        baths: 2,
        sqft: 900,
        price: "$2,200",
        featured: true,
        badge: "Hot Offer",
        badgeVariant: "destructive" as const,
    },
    {
        image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=400&h=250&fit=crop",
        title: "Comfortable Apartment",
        address: "102 Ingraham Street, Brooklyn, NY",
        beds: 4,
        baths: 3,
        sqft: 1800,
        price: "$4,000",
        featured: true,
        badge: "For Sale",
        badgeVariant: "destructive" as const,
    },
    {
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400&h=250&fit=crop",
        title: "Homes on the Hollywood",
        address: "102 Ingraham Street, Brooklyn, NY",
        beds: 3,
        baths: 2,
        sqft: 1400,
        price: "$3,400",
        badge: "For Rent",
        badgeVariant: "default" as const,
    },
    {
        image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=400&h=250&fit=crop",
        title: "Quality House For Sale",
        address: "102 Ingraham Street, Brooklyn, NY",
        beds: 5,
        baths: 3,
        sqft: 2200,
        price: "$2,500",
        badge: "For Rent",
        badgeVariant: "default" as const,
    },
    {
        image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=400&h=250&fit=crop",
        title: "Luxury Family House",
        address: "102 Ingraham Street, Brooklyn, NY",
        beds: 4,
        baths: 3,
        sqft: 1900,
        price: "$3,200",
        badge: "For Rent",
        badgeVariant: "default" as const,
    },
    {
        image: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=400&h=250&fit=crop",
        title: "Luxor Studio Apartment",
        address: "102 Ingraham Street, Brooklyn, NY",
        beds: 2,
        baths: 1,
        sqft: 750,
        price: "$2,200",
        badge: "For Rent",
        badgeVariant: "default" as const,
    },
    {
        image: "https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=400&h=250&fit=crop",
        title: "Warrannah Apartment",
        address: "102 Ingraham Street, Brooklyn, NY",
        beds: 3,
        baths: 2,
        sqft: 1300,
        price: "$1,450",
        featured: true,
        badge: "Hot Offer",
        badgeVariant: "destructive" as const,
    },
    {
        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=400&h=250&fit=crop",
        title: "North Dillard Street",
        address: "102 Ingraham Street, Brooklyn, NY",
        beds: 3,
        baths: 2,
        sqft: 1250,
        price: "$2,200",
        badge: "For Sale",
        badgeVariant: "destructive" as const,
    },
    {
        image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=400&h=250&fit=crop",
        title: "Villa Deluxe Deal",
        address: "228 7th Street, New York, NY",
        beds: 6,
        baths: 4,
        sqft: 3200,
        price: "$2,200",
        badge: "For Rent",
        badgeVariant: "default" as const,
    },
    {
        image: "https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=400&h=250&fit=crop",
        title: "Comfortable Villa in Green",
        address: "102 Ingraham Street, Brooklyn, NY",
        beds: 5,
        baths: 3,
        sqft: 2800,
        price: "$2,500",
        badge: "For Rent",
        badgeVariant: "default" as const,
    },
    {
        image: "https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?w=400&h=250&fit=crop",
        title: "Angkor Penthouse",
        address: "228 7th Street, New York, NY",
        beds: 4,
        baths: 3,
        sqft: 2100,
        price: "$2,900",
        badge: "For Rent",
        badgeVariant: "default" as const,
    },
];

export function PropertyGrid() {
    return (
        <div className="flex-1">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <div>
                    <p className="text-sm text-gray-600">
                        <span className="font-semibold">34,376</span> results
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-600">Sort by:</span>
                        <Select defaultValue="newest">
                            <SelectTrigger className="w-[140px] h-9">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="newest">
                                    Newest Listing
                                </SelectItem>
                                <SelectItem value="price-low">
                                    Price: Low to High
                                </SelectItem>
                                <SelectItem value="price-high">
                                    Price: High to Low
                                </SelectItem>
                                <SelectItem value="popular">
                                    Most Popular
                                </SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="flex gap-1 border rounded-md">
                        <Button variant="ghost" size="icon" className="h-9 w-9">
                            <LayoutGrid className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-9 w-9">
                            <List className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {properties.map((property, index) => (
                    <PropertyCard key={index} {...property} />
                ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-center">
                <Pagination>
                    <PaginationContent>
                        <PaginationItem>
                            <PaginationPrevious href="#" />
                        </PaginationItem>
                        <PaginationItem>
                            <PaginationLink href="#" isActive>
                                1
                            </PaginationLink>
                        </PaginationItem>
                        <PaginationItem>
                            <PaginationLink href="#">2</PaginationLink>
                        </PaginationItem>
                        <PaginationItem>
                            <PaginationLink href="#">3</PaginationLink>
                        </PaginationItem>
                        <PaginationItem>
                            <PaginationEllipsis />
                        </PaginationItem>
                        <PaginationItem>
                            <PaginationLink href="#">21</PaginationLink>
                        </PaginationItem>
                        <PaginationItem>
                            <PaginationNext href="#" />
                        </PaginationItem>
                    </PaginationContent>
                </Pagination>
            </div>
        </div>
    );
}
