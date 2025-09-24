"use client";
import { products } from "@/lib/products";
import ProductCard from "@/components/productcard";
import { useCart } from "@/context/cartcontext";

export default function ProductsPage() {
  const { addToCart } = useCart();

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">All Products</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={addToCart}
          />
        ))}
      </div>
    </div>
  );
}
