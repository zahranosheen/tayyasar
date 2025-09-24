import { products } from "@/lib/products";
import { notFound } from "next/navigation";
import { useCart } from "@/context/cartcontext";
import Button from "@/components/button";

interface Props {
  params: { id: string };
}

export default function ProductDetailPage({ params }: Props) {
  const product = products.find((p) => p.id === params.id);
  const { addToCart } = useCart();

  if (!product) return notFound();

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <img
        src={product.image}
        alt={product.title}
        className="w-full h-80 object-cover rounded-lg"
      />
      <h1 className="text-3xl font-bold mt-4">{product.title}</h1>
      <p className="text-gray-700 mt-2">{product.description}</p>
      <p className="text-xl font-semibold mt-4">${product.price.toFixed(2)}</p>
      <Button
        label="Add to Cart"
        className="mt-6"
        onClick={() => addToCart(product)}
      />
    </div>
  );
}
