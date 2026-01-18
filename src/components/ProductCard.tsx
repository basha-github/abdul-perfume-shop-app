import { Link } from "react-router-dom";
import { Heart, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ProductCardProps {
  id: string;
  name: string;
  shortDescription: string;
  price: number;
  image: string;
  category: string;
}

const ProductCard = ({ id, name, shortDescription, price, image, category }: ProductCardProps) => {
  return (
    <Link to={`/product/${id}`} className="group block">
      <article className="card-luxury rounded-sm overflow-hidden">
        {/* Image Container */}
        <div className="relative aspect-[3/4] overflow-hidden bg-champagne">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          
          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/20 transition-all duration-500" />
          
          {/* Quick Actions - Appear on Hover */}
          <div className="absolute bottom-4 left-4 right-4 flex justify-center gap-3 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
            <Button
              size="icon"
              variant="secondary"
              className="h-10 w-10 rounded-full bg-ivory/95 hover:bg-ivory text-charcoal shadow-lg"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
              }}
            >
              <Heart className="h-4 w-4" />
            </Button>
            <Button
              size="icon"
              variant="secondary"
              className="h-10 w-10 rounded-full bg-ivory/95 hover:bg-ivory text-charcoal shadow-lg"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
              }}
            >
              <ShoppingBag className="h-4 w-4" />
            </Button>
          </div>

          {/* Category Tag */}
          <span className="absolute top-4 left-4 px-3 py-1 bg-ivory/95 text-xs tracking-wider uppercase text-charcoal">
            {category}
          </span>
        </div>

        {/* Content */}
        <div className="p-5">
          <h3 className="font-serif text-xl font-medium text-foreground mb-2 group-hover:text-primary transition-colors">
            {name}
          </h3>
          <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
            {shortDescription}
          </p>
          <div className="flex items-center justify-between">
            <span className="text-lg font-medium text-foreground">
              ${price.toFixed(2)}
            </span>
            <span className="text-xs tracking-wider uppercase text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              View Details →
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
};

export default ProductCard;
