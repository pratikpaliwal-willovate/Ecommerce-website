import { useCart } from "../context/CartContext";

export default function Navbar() {
    const { cart } = useCart();
    return (
        <nav className="navbar">
            <h2>E-Commerce</h2>
            <p>Cart: {cart.length}</p>
        </nav>
    );
}
