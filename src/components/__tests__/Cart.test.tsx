// Importamos utilidades para renderizar componentes, buscar elementos e interactuar con el DOM
import { render, screen, fireEvent } from '@testing-library/react';
// Importamos funciones base de Vitest para organizar los tests
import { describe, it, expect, vi, beforeEach } from 'vitest';
// Importamos el componente Cart que queremos testear
import { Cart } from '../Cart';
// Importamos el hook useCart para poder "hackearlo" (mocking)
import { useCart } from '../../hooks/useCart';

// ESTA LÍNEA ES CLAVE: Le decimos a Vitest que reemplace el archivo real de useCart
// por una versión simulada. Esto nos permite controlar qué devuelve el hook en cada test.
vi.mock('../../hooks/useCart', () => ({
    useCart: vi.fn(), // Definimos useCart como una función simulada
}));

describe('Cart', () => {
    // Creamos una función ficticia para el evento onClose
    const mockOnClose = vi.fn();

    // Esta función se ejecuta ANTES de cada test individual ('it')
    beforeEach(() => {
        // Limpiamos los rastro de llamadas previas para que los tests no se afecten entre sí
        vi.clearAllMocks();
    });

    // Test 1: Verificar que el carrito no aparece si isOpen es falso
    it('does not render when isOpen is false', () => {
        // Configuramos nuestro mock para que devuelva un carrito vacío al llamar a useCart()
        (useCart as any).mockReturnValue({
            cart: [],
            cartTotal: 0,
        });
        // Renderizamos el componente con isOpen={false}
        render(<Cart isOpen={false} onClose={mockOnClose} />);
        // Buscamos el texto "Tu Carrito". Usamos queryByText porque esperamos que NO esté.
        // getByText daría un error si no lo encuentra, queryByText simplemente devuelve null.
        expect(screen.queryByText(/tu carrito/i)).not.toBeInTheDocument();
    });

    // Test 2: Verificar el mensaje cuando no hay productos
    it('renders "empty cart" message when cart is empty', () => {
        // El mock sigue devolviendo un carrito vacío
        (useCart as any).mockReturnValue({
            cart: [],
            cartTotal: 0,
        });
        // Renderizamos el componente abierto
        render(<Cart isOpen={true} onClose={mockOnClose} />);
        // Verificamos que aparezca el mensaje de vacío
        expect(screen.getByText(/tu carrito está vacío/i)).toBeInTheDocument();
    });

    // Test 3: Verificar que los productos se ven correctamente
    it('renders cart items and total', () => {
        // Definimos un producto ficticio para meter en el carrito
        const mockCart = [
            {
                id: 1,
                title: 'Product 1',
                price: 10,
                quantity: 2,
                image: 'image1.jpg',
            },
        ];
        // Configuramos el mock para que devuelva este producto y el total calculado
        (useCart as any).mockReturnValue({
            cart: mockCart,
            cartTotal: 20,
        });

        render(<Cart isOpen={true} onClose={mockOnClose} />);
        // Verificamos que el título del producto aparezca en pantalla
        expect(screen.getByText('Product 1')).toBeInTheDocument();
        // Verificamos que se muestre el desglose de precio y cantidad
        expect(screen.getByText('$10.00 x 2')).toBeInTheDocument();
        // Verificamos que el total final sea correcto
        expect(screen.getByText('$20.00')).toBeInTheDocument();
    });

    // Test 4: Simular el cambio de cantidades (+ y -)
    it('calls updateQuantity when increase/decrease buttons are clicked', () => {
        // Creamos una función mock para rastrear si se intenta actualizar la cantidad
        const mockUpdateQuantity = vi.fn();
        const mockCart = [
            {
                id: 1,
                title: 'Product 1',
                price: 10,
                quantity: 2,
                image: 'image1.jpg',
            },
        ];
        // Pasamos nuestra función mock al componente a través del hook simulado
        (useCart as any).mockReturnValue({
            cart: mockCart,
            cartTotal: 20,
            updateQuantity: mockUpdateQuantity,
        });

        render(<Cart isOpen={true} onClose={mockOnClose} />);

        // Buscamos el botón de incrementar y hacemos clic
        const increaseBtn = screen.getByLabelText(/increase quantity/i);
        fireEvent.click(increaseBtn);
        // Verificamos que updateQuantity se llamó para el ID 1 con la nueva cantidad (2 + 1 = 3)
        expect(mockUpdateQuantity).toHaveBeenCalledWith(1, 3);

        // Buscamos el botón de decrementar y hacemos clic
        const decreaseBtn = screen.getByLabelText(/decrease quantity/i);
        fireEvent.click(decreaseBtn);
        // Verificamos que updateQuantity se llamó con la nueva cantidad (2 - 1 = 1)
        expect(mockUpdateQuantity).toHaveBeenCalledWith(1, 1);
    });

    // Test 5: Simular eliminar un producto
    it('calls removeFromCart when remove button is clicked', () => {
        // Mock para la función de eliminar
        const mockRemoveFromCart = vi.fn();
        const mockCart = [
            {
                id: 1,
                title: 'Product 1',
                price: 10,
                quantity: 1,
                image: 'image1.jpg',
            },
        ];
        (useCart as any).mockReturnValue({
            cart: mockCart,
            cartTotal: 10,
            removeFromCart: mockRemoveFromCart,
        });

        render(<Cart isOpen={true} onClose={mockOnClose} />);
        // Buscamos el botón de la papelera por su aria-label
        const removeButton = screen.getByLabelText(/remove from cart/i);
        // Simulamos el clic
        fireEvent.click(removeButton);
        // Verificamos que removeFromCart se llamó con el ID correcto
        expect(mockRemoveFromCart).toHaveBeenCalledWith(1);
    });

    // Test 6: Verificar el cierre del carrito
    it('calls onClose when close button is clicked', () => {
        (useCart as any).mockReturnValue({
            cart: [],
            cartTotal: 0,
        });
        render(<Cart isOpen={true} onClose={mockOnClose} />);
        // Buscamos el botón 'X' de cerrar
        const closeBtn = screen.getByLabelText(/close cart/i);
        fireEvent.click(closeBtn);
        // Verificamos que la función onClose que pasamos como prop se haya ejecutado
        expect(mockOnClose).toHaveBeenCalledTimes(1);
    });
});
