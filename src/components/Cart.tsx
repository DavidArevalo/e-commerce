import { useCart } from "../hooks/useCart";
import { Button } from "./ui/button";
import { ScrollArea } from "./ui/scroll-area";
import { Trash2, X, ShoppingBag } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Cart = ({ isOpen, onClose }: CartProps) => {
  const { cart, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
          />

          {/* Cart Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md shadow-2xl z-50 flex flex-col bg-background text-left overflow-x-hidden"
          >
            <div className="p-4 flex items-center justify-between border-b shrink-0">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <ShoppingBag /> Tu Carrito
              </h2>
              <Button variant="ghost" size="icon" onClick={onClose} aria-label="Close cart">
                <X />
              </Button>
            </div>

            <ScrollArea className="flex-1 p-4 min-h-0">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-40 text-muted-foreground">
                  <p>Tu carrito está vacío</p>
                </div>
              ) : (
                <div className="space-y-4 pr-2">
                  {cart.map((item) => (
                    <div key={item.id} className="grid grid-cols-[64px_1fr_40px] gap-4 items-center">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-16 h-16 object-contain rounded-md border p-1 shrink-0 bg-white"
                      />
                      <div className="min-w-0 flex flex-col justify-center">
                        <h3 className="text-sm font-medium truncate" title={item.title}>
                          {item.title}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          ${item.price.toFixed(2)} x {item.quantity}
                        </p>
                        <div className="flex items-center gap-2 mt-1">
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-6 w-6 shrink-0"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            aria-label="Decrease quantity"
                          >
                            -
                          </Button>
                          <span className="text-sm font-medium w-4 text-center">{item.quantity}</span>
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-6 w-6 shrink-0"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            aria-label="Increase quantity"
                          >
                            +
                          </Button>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-destructive hover:text-destructive/90 shrink-0"
                        onClick={() => removeFromCart(item.id)}
                        aria-label="Remove from cart"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </ScrollArea>

            {cart.length > 0 && (
              <div className="p-4 border-t">
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between items-center font-bold text-lg">
                    <span>Total</span>
                    <span>${cartTotal.toFixed(2)}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Impuestos y gastos de envío calculados al finalizar la compra.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <Button variant="outline" onClick={clearCart}>
                    Vaciar Carrito
                  </Button>
                  <Button className="font-bold">
                    Pagar Ahora
                  </Button>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
