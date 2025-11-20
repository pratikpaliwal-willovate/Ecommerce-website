import { useCart } from "../context/CartContext";
import { useState } from "react";

export default function ProductCard({ product }) {
    const { addToCart } = useCart();
    const [imageError, setImageError] = useState(false);

    const handleImageError = () => {
        setImageError(true);
    };

    return (
        <div className="card">
            <img 
                src={imageError ? "https://via.placeholder.com/200x200?text=No+Image" : product.image} 
                alt={product.name}
                onError={handleImageError}
                style={{ height: "200px", objectFit: "cover" }}
            />
            <h3>{product.name}</h3>
            <p>₹{product.price}</p>
            <button onClick={() => addToCart(product)}>Add to Cart</button>
        </div>
    );
}
