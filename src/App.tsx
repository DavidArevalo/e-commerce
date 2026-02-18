import { useState } from 'react'
import './App.css'
import { ProductList } from './components/ProductList'
import { StoreProvider } from './context/StoreContext'
import { CartProvider } from './context/CartContext'
import { ThemeProvider } from './context/ThemeContext'
import { Header } from './components/Header'
import { Cart } from './components/Cart'

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false)

  return (
    <ThemeProvider defaultTheme="system" storageKey="e-commerce-theme">
      <CartProvider>
        <StoreProvider>
          <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
            <Header onCartClick={() => setIsCartOpen(true)} />

            <main className="p-4 container mx-auto">
              <ProductList />
            </main>

            <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
          </div>
        </StoreProvider>
      </CartProvider>
    </ThemeProvider>
  )
}

export default App
