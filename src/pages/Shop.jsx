import { useEffect, useState } from "react";
import productsData from "../data/products.json"; // ✅ correct import
import ProductCard from "../components/Productcard";

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    try {
      setProducts(productsData); // use imported data directly
    } catch (err) {
      setError("Failed to load products");
      console.error(err);
    }
  }, []);

  if (error) {
    return <h2>{error}</h2>;
  }

  return (
    <div
  style={{
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
    gap: "20px",
  }}
>
  {products.map((product) => (
    <ProductCard
      key={product.id}
      name={product.name}
      category={product.category}
      price={product.price}
    />
  ))}
</div>
  );
};

export default Shop;
