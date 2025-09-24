import Link from "next/link";
import { Product } from "@/types";
import Button from "@/components/button";

interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
}

const ProductCard = ({ product, onAddToCart }: ProductCardProps) => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">
      <Link href={`/products/${product.id}`}>
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-48 object-cover"
        />
      </Link>
      <div className="p-4">
        <h3 className="text-lg font-semibold">{product.title}</h3>
        <p className="text-gray-600">${product.price.toFixed(2)}</p>
        {onAddToCart && (
          <Button
            label="Add to Cart"
            className="mt-3 w-full"
            onClick={() => onAddToCart(product)}
          />
        )}
      </div>
    </div>
  );
};

export default ProductCard;
