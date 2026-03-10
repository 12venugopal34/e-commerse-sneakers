export default function Checkout() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12 min-h-screen">
      <h1 className="font-heading text-5xl md:text-7xl font-bold uppercase tracking-wide mb-12">
        Secure <span className="text-red-500">Checkout</span>
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        
        {/* Forms */}
        <div className="flex flex-col gap-10">
          
          {/* Shipping Address */}
          <section>
            <h2 className="font-heading text-3xl font-bold uppercase tracking-wide mb-6">Shipping Information</h2>
            <form className="grid grid-cols-2 gap-4">
              <input type="text" placeholder="First Name" className="col-span-1 bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500 transition-colors" />
              <input type="text" placeholder="Last Name" className="col-span-1 bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500 transition-colors" />
              <input type="text" placeholder="Address Line 1" className="col-span-2 bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500 transition-colors" />
              <input type="text" placeholder="City" className="col-span-1 bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500 transition-colors" />
              <input type="text" placeholder="ZIP Code" className="col-span-1 bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500 transition-colors" />
              <input type="email" placeholder="Email Address" className="col-span-2 bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500 transition-colors" />
            </form>
          </section>

          {/* Payment */}
          <section>
            <h2 className="font-heading text-3xl font-bold uppercase tracking-wide mb-6">Payment Method</h2>
            <form className="grid grid-cols-2 gap-4">
              <input type="text" placeholder="Card Number" className="col-span-2 bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500 transition-colors" />
              <input type="text" placeholder="MM/YY" className="col-span-1 bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500 transition-colors" />
              <input type="text" placeholder="CVC" className="col-span-1 bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500 transition-colors" />
            </form>
          </section>

          <button className="w-full bg-red-500 text-white py-4 rounded-xl font-bold uppercase tracking-wider hover:bg-red-600 transition-colors mt-4">
            Place Order
          </button>
        </div>

        {/* Order Summary (Static Mock) */}
        <div>
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 sticky top-28">
            <h2 className="font-heading text-3xl font-bold uppercase tracking-wide mb-6">Order Summary</h2>
            
            <div className="flex flex-col gap-6 text-zinc-300 border-b border-zinc-800 pb-6 mb-6">
              
              <div className="flex justify-between items-center bg-zinc-950 p-4 rounded-xl border border-zinc-800/50">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-zinc-800 rounded-lg overflow-hidden shrink-0">
                    <img src="https://images.unsplash.com/photo-1584735175315-9d5823ea25e5?auto=format&fit=crop&w=150&q=80" alt="Nike" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <p className="font-bold text-white leading-tight">Air Jordan 1 Retro</p>
                    <p className="text-zinc-500 text-xs">Size: 9 | Qty: 1</p>
                  </div>
                </div>
                <span className="font-bold text-white">$180</span>
              </div>

            </div>

             <div className="flex flex-col gap-3 text-sm text-zinc-400 mb-6">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-white">$180.00</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="text-green-500">Free</span>
              </div>
              <div className="flex justify-between">
                <span>Estimated Tax</span>
                <span className="text-white">$12.50</span>
              </div>
            </div>

            <div className="flex justify-between items-end border-t border-zinc-800 pt-6">
              <span className="text-lg font-bold">Total</span>
              <span className="text-4xl font-bold font-heading text-red-500">$192.50</span>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
