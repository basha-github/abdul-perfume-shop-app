import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const HeroBanner = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1541643600914-78b084683601?w=1920&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-charcoal/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-2xl animate-slide-up">
          <span className="inline-block text-gold-light tracking-[0.3em] uppercase text-sm mb-6">
            New Collection 2026
          </span>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-medium text-ivory leading-tight mb-6">
            Discover Your
            <span className="block italic text-gold-light">Signature Scent</span>
          </h1>
          
          <p className="text-lg text-ivory/80 leading-relaxed mb-10 max-w-lg">
            Immerse yourself in a world of exquisite fragrances crafted from the finest 
            ingredients. Each perfume tells a unique story of elegance and sophistication.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button 
              className="btn-luxury group"
              onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Explore Collection
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              variant="outline"
              className="border-ivory/50 text-ivory hover:bg-ivory hover:text-charcoal tracking-wider uppercase text-sm px-8 py-3 h-auto"
            >
              Our Story
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-ivory/50 rounded-full flex justify-center pt-2">
          <div className="w-1 h-3 bg-ivory/50 rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;
