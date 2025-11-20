//import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import Navbar from "./components/Navbar";
import Cart from "./components/cart";
import { CartProvider } from "./context/CartContext";

export default function App() {
    return (
        <CartProvider>
            <Navbar />
            <ProductList />
            <Cart />
        </CartProvider>
    );
}
