import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";

export default function ProductList() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);
                const response = await fetch("http://localhost:5000/products");
                if (!response.ok) {
                    throw new Error(`Backend error: ${response.status}`);
                }
                const data = await response.json();
                console.log("Fetched products:", data);
                setProducts(data);
                setError(null);
            } catch (err) {
                console.error("Error fetching products:", err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    if (loading) {
        return <div className="product-list"><p>Loading products...</p></div>;
    }

    if (error) {
        return <div className="product-list"><p style={{color: 'red'}}>Error: {error}</p></div>;
    }

    if (products.length === 0) {
        return <div className="product-list"><p>No products found</p></div>;
    }

    return (
        <div className="product-list">
            {products.map(p => (
                <ProductCard key={p.id} product={p} />
            ))}
        </div>
    );
}
