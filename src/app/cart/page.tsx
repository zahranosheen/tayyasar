"use client";

import { useCart } from "@/context/cartcontext";
import Button from "@/components/button";

export default function CartPage() {
  const { cart, updateQuantity, removeFromCart } = useCart();
  const total = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Your Cart</h1>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="space-y-6">
          {cart.map((item) => (
            <div
              key={item.product.id}
              className="flex items-center bg-white p-4 rounded-lg shadow"
            >
              <img
                src={item.product.image}
                alt={item.product.title}
                className="w-24 h-24 object-cover rounded-lg"
              />
              <div className="ml-4 flex-1">
                <h2 className="text-lg font-semibold">{item.product.title}</h2>
                <p>${item.product.price.toFixed(2)}</p>
                <div className="flex items-center gap-2 mt-2">
                  <input
                    type="number"
                    min={1}
                    value={item.quantity}
                    onChange={(e) =>
                      updateQuantity(item.product.id, +e.target.value)
                    }
                    className="w-16 border rounded px-2 py-1"
                  />
                  <Button
                    label="Remove"
                    className="bg-red-500 hover:bg-red-600"
                    onClick={() => removeFromCart(item.product.id)}
                  />
                </div>
              </div>
            </div>
          ))}

          <div className="text-right font-bold text-xl">
            Total: ${total.toFixed(2)}
          </div>
          <Button label="Checkout" className="w-full" />
        </div>
      )}
    </div>
  );
}
