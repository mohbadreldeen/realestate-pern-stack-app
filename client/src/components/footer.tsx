import {
    Home,
    MapPin,
    Phone,
    Mail,
    Facebook,
    Twitter,
    Instagram,
    Linkedin,
    Send,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Footer() {
    return (
        <footer className="bg-slate-900 text-white">
            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
                    {/* Contact Us */}
                    <div>
                        <h3 className="font-semibold text-lg mb-4">
                            Contact Us
                        </h3>
                        <div className="space-y-3 text-sm text-gray-300">
                            <div className="flex items-start gap-3">
                                <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                                <span>
                                    329 Queensberry Street, North Melbourne VIC
                                    3051, Australia
                                </span>
                            </div>
                            <div className="flex items-center gap-3">
                                <Phone className="w-4 h-4 flex-shrink-0" />
                                <span>+1 267 556 6821</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <Mail className="w-4 h-4 flex-shrink-0" />
                                <span>contact@mail.com</span>
                            </div>
                        </div>

                        {/* Social Icons */}
                        <div className="flex gap-2 mt-4">
                            <Button
                                size="icon"
                                variant="ghost"
                                className="h-8 w-8 text-gray-300 hover:text-white hover:bg-slate-800"
                            >
                                <Facebook className="h-4 w-4" />
                            </Button>
                            <Button
                                size="icon"
                                variant="ghost"
                                className="h-8 w-8 text-gray-300 hover:text-white hover:bg-slate-800"
                            >
                                <Twitter className="h-4 w-4" />
                            </Button>
                            <Button
                                size="icon"
                                variant="ghost"
                                className="h-8 w-8 text-gray-300 hover:text-white hover:bg-slate-800"
                            >
                                <Instagram className="h-4 w-4" />
                            </Button>
                            <Button
                                size="icon"
                                variant="ghost"
                                className="h-8 w-8 text-gray-300 hover:text-white hover:bg-slate-800"
                            >
                                <Linkedin className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>

                    {/* Discover */}
                    <div>
                        <h3 className="font-semibold text-lg mb-4">Discover</h3>
                        <ul className="space-y-2 text-sm text-gray-300">
                            <li>
                                <a
                                    href="#"
                                    className="hover:text-white transition-colors"
                                >
                                    Chicago
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#"
                                    className="hover:text-white transition-colors"
                                >
                                    Los Angeles
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#"
                                    className="hover:text-white transition-colors"
                                >
                                    Miami
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#"
                                    className="hover:text-white transition-colors"
                                >
                                    New York
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Lists by Category */}
                    <div>
                        <h3 className="font-semibold text-lg mb-4">
                            Lists by Category
                        </h3>
                        <ul className="space-y-2 text-sm text-gray-300">
                            <li>
                                <a
                                    href="#"
                                    className="hover:text-white transition-colors"
                                >
                                    Apartments
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#"
                                    className="hover:text-white transition-colors"
                                >
                                    Condos
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#"
                                    className="hover:text-white transition-colors"
                                >
                                    Houses
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#"
                                    className="hover:text-white transition-colors"
                                >
                                    Offices
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#"
                                    className="hover:text-white transition-colors"
                                >
                                    Retail
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#"
                                    className="hover:text-white transition-colors"
                                >
                                    Villas
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-semibold text-lg mb-4">
                            Quick Links
                        </h3>
                        <ul className="space-y-2 text-sm text-gray-300 mb-4">
                            <li>
                                <a
                                    href="#"
                                    className="hover:text-white transition-colors"
                                >
                                    About Us
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#"
                                    className="hover:text-white transition-colors"
                                >
                                    Membership
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#"
                                    className="hover:text-white transition-colors"
                                >
                                    Favorite
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#"
                                    className="hover:text-white transition-colors"
                                >
                                    Submit Property
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#"
                                    className="hover:text-white transition-colors"
                                >
                                    Agent Login
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Newsletter */}
                <div className="border-t border-slate-800 pt-8">
                    <div className="max-w-md mx-auto lg:max-w-none lg:mx-0">
                        <h3 className="font-semibold text-lg mb-3">
                            Subscribe
                        </h3>
                        <div className="flex gap-2">
                            <Input
                                type="email"
                                placeholder="Enter your email"
                                className="bg-slate-800 border-slate-700 text-white placeholder:text-gray-400"
                            />
                            <Button className="bg-blue-600 hover:bg-blue-700">
                                <Send className="w-4 h-4" />
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-slate-800">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-400">
                        <div className="flex items-center gap-2">
                            <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                                <Home className="w-3 h-3 text-white" />
                            </div>
                            <span>
                                Copyright © 2025 Housingpro. All Rights
                                Reserved.
                            </span>
                        </div>
                        <div className="flex gap-6">
                            <a
                                href="#"
                                className="hover:text-white transition-colors"
                            >
                                Terms
                            </a>
                            <a
                                href="#"
                                className="hover:text-white transition-colors"
                            >
                                Site Map
                            </a>
                            <a
                                href="#"
                                className="hover:text-white transition-colors"
                            >
                                Privacy policy
                            </a>
                            <a
                                href="#"
                                className="hover:text-white transition-colors"
                            >
                                Cookie Policy
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
