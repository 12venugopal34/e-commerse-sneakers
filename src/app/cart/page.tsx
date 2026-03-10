"use client";

import { mockProducts } from "@/lib/data";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ArrowRight, Trash2 } from "lucide-react";
import { useState } from "react";

export default function Cart() {
  // Mock cart state based on mock products
  const [cartItems, setCartItems] = useState([
    { product: mockProducts[0], size: 9, quantity: 1 },
    { product: mockProducts[2], size: 10, quantity: 2 },
  ]);

  const updateQuantity = (index: number, change: number) => {
    const newItems = [...cartItems];
    const newQuantity = newItems[index].quantity + change;
    
    if (newQuantity > 0) {
      newItems[index].quantity = newQuantity;
      setCartItems(newItems);
    }
  };

  const removeItem = (index: number) => {
    const newItems = cartItems.filter((_, i) => i !== index);
    setCartItems(newItems);
  };

  const subtotal = cartItems.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const shipping = subtotal > 150 ? 0 : 15;
  const isFreeShipping = subtotal > 150;
  const total = subtotal + shipping;

  if (cartItems.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-24 min-h-[70vh] flex flex-col items-center justify-center text-center">
        <h1 className="font-heading text-6xl font-bold uppercase tracking-wide mb-6">Your Cart is Empty</h1>
        <p className="text-zinc-400 mb-10 max-w-md mx-auto">
          Looks like you haven&apos;t added any heat to your cart yet. Discover the latest drops in our shop.
        </p>
        <Link 
          href="/shop"
          className="bg-white text-zinc-950 px-8 py-4 rounded-full font-bold uppercase tracking-wider hover:bg-zinc-200 transition-colors"
        >
          Explore Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 min-h-screen">
      <h1 className="font-heading text-5xl md:text-7xl font-bold uppercase tracking-wide mb-12">
        Your <span className="text-red-500">Cart</span>
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Cart Items List */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div className="hidden sm:grid grid-cols-12 gap-4 pb-4 border-b border-zinc-800 text-xs font-bold uppercase tracking-wider text-zinc-500">
            <div className="col-span-6">Product</div>
            <div className="col-span-3 text-center">Quantity</div>
            <div className="col-span-3 text-right">Total</div>
          </div>

          {cartItems.map((item, idx) => (
            <div key={`${item.product.id}-${item.size}`} className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center py-6 border-b border-zinc-800/50">
              {/* Product Info */}
              <div className="col-span-1 sm:col-span-6 flex gap-6">
                <Link href={`/shop/${item.product.id}`} className="relative w-24 h-24 sm:w-32 sm:h-32 rounded-xl overflow-hidden bg-white shrink-0">
                  <Image 
                    src={item.product.image} 
                    alt={item.product.name} 
                    fill 
                    className="object-cover" 
                  />
                </Link>
                <div className="flex flex-col justify-center">
                  <p className="text-zinc-500 text-xs font-bold uppercase tracking-wider mb-1">{item.product.brand}</p>
                  <Link href={`/shop/${item.product.id}`} className="font-bold text-lg hover:text-red-500 transition-colors line-clamp-2 leading-tight mb-2">
                    {item.product.name}
                  </Link>
                  <p className="text-zinc-400 text-sm mb-2">Size: {item.size}</p>
                  <button onClick={() => removeItem(idx)} className="text-red-500 flex items-center gap-1 text-sm font-medium hover:text-red-400 w-fit">
                    <Trash2 className="w-4 h-4" /> Remove
                  </button>
                </div>
              </div>

              {/* Quantity */}
              <div className="col-span-1 sm:col-span-3 flex justify-between sm:justify-center items-center">
                <div className="flex items-center gap-4 bg-zinc-900 rounded-full px-4 py-2 border border-zinc-800">
                  <button onClick={() => updateQuantity(idx, -1)} className="text-zinc-400 hover:text-white">
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="font-bold w-4 text-center">{item.quantity}</span>
                  <button onClick={() => updateQuantity(idx, 1)} className="text-zinc-400 hover:text-white">
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Price Total */}
              <div className="col-span-1 sm:col-span-3 sm:text-right flex justify-between sm:block">
                <span className="sm:hidden text-zinc-500 font-medium">Subtotal</span>
                <span className="font-bold text-xl">${item.product.price * item.quantity}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 sticky top-28">
            <h2 className="font-heading text-3xl font-bold uppercase tracking-wide mb-6">Order Summary</h2>
            
            <div className="flex flex-col gap-4 text-zinc-300 border-b border-zinc-800 pb-6 mb-6">
              <div className="flex justify-between">
                <span>Subtotal ({cartItems.reduce((a, b) => a + b.quantity, 0)} items)</span>
                <span className="font-bold text-white">${subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span>Estimated Shipping</span>
                <span className="font-bold text-white">
                  {isFreeShipping ? <span className="text-green-500">Free</span> : `$${shipping}`}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Taxes</span>
                <span>Calculated at checkout</span>
              </div>
            </div>

            <div className="flex justify-between items-end mb-8">
              <span className="text-xl font-bold">Total</span>
              <span className="text-4xl font-bold font-heading text-red-500">${total}</span>
            </div>

            {!isFreeShipping && (
              <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 mb-8 text-sm text-zinc-400 text-center">
                Spend <span className="text-white font-bold">${150 - subtotal}</span> more to unlock <span className="text-green-500 font-bold uppercase tracking-wider">Free Shipping</span>
              </div>
            )}

            <Link href="/checkout" className="w-full bg-white text-zinc-950 py-4 rounded-xl font-bold uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-zinc-200 transition-colors">
              Proceed to Checkout
              <ArrowRight className="w-5 h-5" />
            </Link>
            
            <p className="text-center text-zinc-500 text-xs mt-6">Secure Checkout powered by SneakerX.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
