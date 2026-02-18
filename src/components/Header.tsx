import { ShoppingBag } from "lucide-react";
import { useCart } from "../hooks/useCart";
import { Button } from "./ui/button";
import { ModeToggle } from "./ModeToggle";

interface HeaderProps {
    onCartClick: () => void;
}

export const Header = ({ onCartClick }: HeaderProps) => {
    const { cart } = useCart();
    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

    return (
        <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
            <div className="flex h-16 items-center justify-between px-6">
                <div className="flex items-center gap-2">
                    <h1 className="text-xl font-bold tracking-tight sm:text-2xl">
                        E-Commerce
                    </h1>
                </div>

                <div className="flex items-center gap-4">
                    <ModeToggle />

                    <Button
                        variant="outline"
                        size="icon"
                        className="relative"
                        onClick={onCartClick}
                        aria-label="Open cart"
                    >
                        <ShoppingBag className="h-5 w-5" />
                        {cartCount > 0 && (
                            <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                                {cartCount}
                            </span>
                        )}
                    </Button>
                </div>
            </div>
        </header>
    );
};
