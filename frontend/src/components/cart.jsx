import { useCart } from "../context/CartContext";

export default function Cart() {
    const { cart } = useCart();

    const placeOrder = async () => {
        const res = await fetch("http://localhost:5000/orders", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(cart)
        });

        const data = await res.json();
        alert(data.message);
    };

    return (
        <div className="cart">
            <h2>Your Cart</h2>
            {cart.map((item, i) => (
                <p key={i}>{item.name} — ₹{item.price}</p>
            ))}
            <button onClick={placeOrder}>Place Order</button>
        </div>
    );
}
