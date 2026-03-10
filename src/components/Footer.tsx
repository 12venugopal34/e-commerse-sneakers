import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-zinc-900 border-t border-zinc-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="col-span-1 md:col-span-1">
          <Link href="/" className="inline-block mb-4">
            <span className="font-heading text-3xl font-bold tracking-wider text-white">
              SNEAKER<span className="text-red-500">X</span>
            </span>
          </Link>
          <p className="text-zinc-400 text-sm leading-relaxed mb-6">
            The ultimate destination for premium sneakers. We bring you the most exclusive drops, classics, and streetwear staples.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-heading text-xl font-bold tracking-wide text-white mb-4 uppercase">Shop</h4>
          <ul className="flex flex-col gap-3">
            <li><Link href="/shop" className="text-zinc-400 hover:text-red-400 transition-colors text-sm">All Sneakers</Link></li>
            <li><Link href="/shop?brand=nike" className="text-zinc-400 hover:text-red-400 transition-colors text-sm">Nike</Link></li>
            <li><Link href="/shop?brand=adidas" className="text-zinc-400 hover:text-red-400 transition-colors text-sm">Adidas</Link></li>
            <li><Link href="/shop?brand=puma" className="text-zinc-400 hover:text-red-400 transition-colors text-sm">Puma</Link></li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h4 className="font-heading text-xl font-bold tracking-wide text-white mb-4 uppercase">Support</h4>
          <ul className="flex flex-col gap-3">
            <li><Link href="/faq" className="text-zinc-400 hover:text-red-400 transition-colors text-sm">FAQ</Link></li>
            <li><Link href="/shipping" className="text-zinc-400 hover:text-red-400 transition-colors text-sm">Shipping & Returns</Link></li>
            <li><Link href="/contact" className="text-zinc-400 hover:text-red-400 transition-colors text-sm">Contact Us</Link></li>
            <li><Link href="/size-guide" className="text-zinc-400 hover:text-red-400 transition-colors text-sm">Size Guide</Link></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="font-heading text-xl font-bold tracking-wide text-white mb-4 uppercase">Stay in the loop</h4>
          <p className="text-zinc-400 text-sm mb-4">Sign up to get the latest on drops, sales, and more.</p>
          <form className="flex gap-2">
            <input 
              type="email" 
              placeholder="Email address" 
              className="bg-zinc-950 border border-zinc-800 text-white text-sm rounded-md px-4 py-2 w-full focus:outline-none focus:border-red-500 transition-colors"
            />
            <button className="bg-white text-zinc-950 px-4 py-2 rounded-md font-bold text-sm hover:bg-zinc-200 transition-colors">
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-zinc-800 flex flex-col md:flex-row items-center justify-between text-zinc-500 text-sm">
        <p>&copy; {new Date().getFullYear()} SneakerX. All rights reserved.</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
        </div>
      </div>
    </footer>
  );
}
