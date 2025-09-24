import Link from "next/link";
import { products } from "@/lib/products";
import ProductCard from "@/components/productcard";

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-blue-600 text-white rounded-xl p-10 text-center shadow-lg">
        <h1 className="text-4xl font-bold mb-4">Welcome to MyShop</h1>
        <p className="mb-6">Your one-stop shop for amazing products.</p>
        <Link
          href="/products"
          className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold shadow hover:bg-gray-100"
        >
          Shop Now
        </Link>
      </section>

      {/* Featured Products */}
      <section className="mt-10">
        <h2 className="text-2xl font-bold mb-6">Featured Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {products.slice(0, 3).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
