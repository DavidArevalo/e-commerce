// Importamos las utilidades de React Testing Library para renderizar y buscar elementos
import { render, screen, fireEvent } from '@testing-library/react';
// Importamos funciones básicas de Vitest para definir los tests y aserciones
import { describe, it, expect, vi } from 'vitest';
// Importamos el componente que vamos a probar
import { QuantitySelector } from '../QuantitySelector';

// 'describe' agrupa todos los tests relacionados con el componente QuantitySelector
describe('QuantitySelector', () => {
    // Definimos las propiedades por defecto (props) que necesita el componente
    const defaultProps = {
        quantity: 1,
        handleIncrement: vi.fn(), // vi.fn() crea una función "mock" (falsa) para rastrear llamadas
        handleDecrement: vi.fn(), // Otra función mock para el decremento
    };

    // Primer test: Verificar que el componente muestra el número correcto
    it('renders the current quantity', () => {
        // Renderizamos el componente con las props por defecto
        render(<QuantitySelector {...defaultProps} />);
        // Buscamos un campo de entrada (input) que tenga el valor '1'
        const input = screen.getByDisplayValue('1');
        // Verificamos que ese elemento realmente exista en el documento
        expect(input).toBeInTheDocument();
    });

    // Segundo test: Simular el clic en el botón de incrementar (+)
    it('calls handleIncrement when plus button is clicked', () => {
        // Renderizamos el componente
        render(<QuantitySelector {...defaultProps} />);
        // Buscamos el botón usando su etiqueta de accesibilidad (aria-label)
        const plusButton = screen.getByLabelText(/increment/i);
        // Simulamos un evento de clic en el botón encontrado
        fireEvent.click(plusButton);
        // Verificamos que la función handleIncrement haya sido llamada exactamente 1 vez
        expect(defaultProps.handleIncrement).toHaveBeenCalledTimes(1);
    });

    // Tercer test: Simular el clic en el botón de decrementar (-)
    it('calls handleDecrement when minus button is clicked', () => {
        // Renderizamos el componente, esta vez con una cantidad de 2 para que el botón no esté deshabilitado
        render(<QuantitySelector {...defaultProps} quantity={2} />);
        // Buscamos el botón de decrementar por su etiqueta aria-label
        const minusButton = screen.getByLabelText(/decrement/i);
        // Simulamos el clic
        fireEvent.click(minusButton);
        // Verificamos que handleDecrement se haya ejecutado 1 vez
        expect(defaultProps.handleDecrement).toHaveBeenCalledTimes(1);
    });

    // Cuarto test: Verificar que no se pueda bajar de 1
    it('disables minus button when quantity is 1', () => {
        // Renderizamos con cantidad 1
        render(<QuantitySelector {...defaultProps} quantity={1} />);
        // Buscamos el botón de decrementar
        const minusButton = screen.getByLabelText(/decrement/i);
        // Verificamos que el atributo 'disabled' esté presente (el botón debe estar bloqueado)
        expect(minusButton).toBeDisabled();
    });

    // Quinto test: Verificar que el botón se activa cuando la cantidad es mayor a 1
    it('enables minus button when quantity is greater than 1', () => {
        // Renderizamos con cantidad 2
        render(<QuantitySelector {...defaultProps} quantity={2} />);
        // Buscamos el botón de decrementar
        const minusButton = screen.getByLabelText(/decrement/i);
        // Verificamos que el botón NO esté deshabilitado
        expect(minusButton).not.toBeDisabled();
    });
});
