import { useState } from "react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Star, ShoppingCart } from "lucide-react"
import type { Product } from "../types/Product";
import { QuantitySelector } from "./QuantitySelector";
import { useCart } from "../hooks/useCart";

export const ProductCard = (product: Product) => {
  const { title, price, image, category, rating } = product;
  const { rate, count } = rating;

  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  const handleIncrement = () => setQuantity(prev => prev + 1);
  const handleDecrement = () => setQuantity(prev => Math.max(1, prev - 1));

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setQuantity(1); // Opcional: resetear la cantidad después de añadir
  };

  const renderStars = (ratingValue: number) => {
    return Array.from({ length: 5 }).map((_, index) => (
      <Star
        key={index}
        className={`h-3 w-3 ${index < Math.round(ratingValue)
          ? "fill-yellow-400 text-yellow-400"
          : "text-gray-200"
          }`}
      />
    ));
  };

  return (
    <Card className="group relative flex h-full flex-col overflow-hidden transition-all hover:shadow-lg border-slate-200">
      <div className="relative aspect-square overflow-hidden p-6">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-110"
        />
        <Badge
          variant="secondary"
          className="absolute top-3 right-3 opacity-90 backdrop-blur-sm capitalize"
        >
          {category}
        </Badge>
      </div>
      <CardHeader className="p-4 pb-2">
        <CardTitle className="text-md font-semibold leading-tight line-clamp-1" title={title}>
          {title}
        </CardTitle>
        <div className="flex items-center space-x-1 mt-1">
          {renderStars(rate)}
          <span className="text-xs text-muted-foreground ml-2">
            ({count} reviews)
          </span>
        </div>
      </CardHeader>
      <CardContent className="p-4 pt-0 grow">
        <div className="mt-2">
          <span className="text-2xl font-bold">
            ${price.toFixed(2)}
          </span>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0 gap-3">
        <QuantitySelector quantity={quantity} handleIncrement={handleIncrement} handleDecrement={handleDecrement} />
        <Button
          className="flex-1 h-8 transition-all active:scale-95 gap-2"
          onClick={handleAddToCart}
        >
          <ShoppingCart className="h-4 w-4" />
          Agregar al carrito
        </Button>
      </CardFooter>
    </Card>
  );
};