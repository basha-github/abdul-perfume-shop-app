import { Link } from "react-router-dom";
import { Instagram, Facebook, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-charcoal text-ivory py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="inline-block mb-6">
              <span className="text-2xl font-serif font-semibold tracking-wide">
                LUMIÈRE
              </span>
              <span className="block text-xs tracking-widest text-ivory/60 uppercase mt-1">
                Parfums
              </span>
            </Link>
            <p className="text-ivory/60 text-sm leading-relaxed mb-6">
              Crafting exceptional fragrances since 1920. Each perfume is a 
              masterpiece of artisanal excellence.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-ivory/60 hover:text-gold-light transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-ivory/60 hover:text-gold-light transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-ivory/60 hover:text-gold-light transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Collections */}
          <div>
            <h4 className="font-serif text-lg mb-6">Collections</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/" className="text-ivory/60 hover:text-gold-light transition-colors">Eau de Parfum</Link></li>
              <li><Link to="/" className="text-ivory/60 hover:text-gold-light transition-colors">Eau de Toilette</Link></li>
              <li><Link to="/" className="text-ivory/60 hover:text-gold-light transition-colors">Parfum</Link></li>
              <li><Link to="/" className="text-ivory/60 hover:text-gold-light transition-colors">Gift Sets</Link></li>
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h4 className="font-serif text-lg mb-6">Customer Care</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/" className="text-ivory/60 hover:text-gold-light transition-colors">Contact Us</Link></li>
              <li><Link to="/" className="text-ivory/60 hover:text-gold-light transition-colors">Shipping & Returns</Link></li>
              <li><Link to="/" className="text-ivory/60 hover:text-gold-light transition-colors">FAQ</Link></li>
              <li><Link to="/" className="text-ivory/60 hover:text-gold-light transition-colors">Track Order</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-serif text-lg mb-6">Newsletter</h4>
            <p className="text-ivory/60 text-sm mb-4">
              Subscribe for exclusive offers and new arrivals.
            </p>
            <form className="flex flex-col gap-3">
              <input
                type="email"
                placeholder="Your email"
                className="bg-transparent border border-ivory/30 px-4 py-2 text-sm placeholder:text-ivory/40 focus:outline-none focus:border-gold-light transition-colors"
              />
              <button className="bg-primary hover:bg-gold-dark text-primary-foreground py-2 text-sm tracking-wider uppercase transition-colors">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-ivory/20 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-ivory/40 text-sm">
            © 2026 Lumière Parfums. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <Link to="/" className="text-ivory/40 hover:text-ivory/80 transition-colors">Privacy Policy</Link>
            <Link to="/" className="text-ivory/40 hover:text-ivory/80 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
