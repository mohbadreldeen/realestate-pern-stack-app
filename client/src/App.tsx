import { Header } from "@/components/header";
import { MapSection } from "@/components/map-section";
import { Sidebar } from "@/components/sidebar";
import { PropertyGrid } from "@/components/property-grid";
import { Footer } from "@/components/footer";
import "./styles/index.css";
export default function App() {
    return (
        <div className="min-h-screen flex flex-col">
            <Header />
            <MapSection />

            <main className="flex-1 bg-gray-50 py-12">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col lg:flex-row gap-8">
                        <Sidebar />
                        <PropertyGrid />
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
