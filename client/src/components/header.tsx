import { Home, Phone, User } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Header() {
    return (
        <header className="bg-white border-b">
            <div className="container mx-auto px-4 py-4">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                            <Home className="w-4 h-4 text-white" />
                        </div>
                        <span className="text-xl font-semibold text-gray-900">
                            Housing
                        </span>
                    </div>

                    {/* Navigation */}
                    <nav className="hidden md:flex items-center gap-8">
                        <a
                            href="#"
                            className="text-sm font-medium text-gray-900 hover:text-blue-600"
                        >
                            HOME
                        </a>
                        <a
                            href="#"
                            className="text-sm font-medium text-gray-600 hover:text-blue-600"
                        >
                            LISTING
                        </a>
                        <a
                            href="#"
                            className="text-sm font-medium text-gray-600 hover:text-blue-600"
                        >
                            PROPERTY
                        </a>
                        <a
                            href="#"
                            className="text-sm font-medium text-gray-600 hover:text-blue-600"
                        >
                            PAGES
                        </a>
                        <a
                            href="#"
                            className="text-sm font-medium text-gray-600 hover:text-blue-600"
                        >
                            CONTACT
                        </a>
                    </nav>

                    {/* Right side actions */}
                    <div className="flex items-center gap-4">
                        <div className="hidden md:flex items-center gap-2 text-sm text-gray-600">
                            <Phone className="w-4 h-4" />
                            <span>+1 267 556 6821</span>
                        </div>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="rounded-full"
                        >
                            <User className="w-5 h-5" />
                        </Button>
                        <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                            <User className="w-4 h-4 mr-2" />
                            Create Listing
                        </Button>
                    </div>
                </div>
            </div>
        </header>
    );
}
