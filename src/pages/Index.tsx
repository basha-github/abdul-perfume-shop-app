import Navbar from "@/components/Navbar";
import HeroBanner from "@/components/HeroBanner";
import ProductsSection from "@/components/ProductsSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <HeroBanner />
        <ProductsSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
