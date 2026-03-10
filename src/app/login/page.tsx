import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Login() {
  return (
    <div className="min-h-[85vh] flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-3xl p-8 shadow-2xl">
        <div className="text-center mb-10">
          <Link href="/" className="inline-block mb-6">
            <span className="font-heading text-4xl font-bold tracking-wider text-white">
              SNEAKER<span className="text-red-500">X</span>
            </span>
          </Link>
          <h1 className="font-heading text-3xl font-bold uppercase tracking-wide">Welcome Back</h1>
          <p className="text-zinc-400 mt-2 text-sm">Enter your credentials to access your account.</p>
        </div>

        <form className="flex flex-col gap-5">
          <div>
            <label className="block text-zinc-400 text-xs font-bold uppercase tracking-wider mb-2">Email Address</label>
            <input 
              type="email" 
              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-red-500 transition-colors" 
              placeholder="you@example.com"
            />
          </div>
          
          <div>
            <div className="flex justify-between mb-2">
              <label className="block text-zinc-400 text-xs font-bold uppercase tracking-wider">Password</label>
              <a href="#" className="text-red-500 text-xs font-medium hover:text-red-400 transition-colors">Forgot?</a>
            </div>
            <input 
              type="password" 
              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-red-500 transition-colors" 
              placeholder="••••••••"
            />
          </div>

          <button className="w-full bg-white text-zinc-950 py-4 rounded-xl font-bold uppercase tracking-wider hover:bg-zinc-200 transition-colors mt-4 flex items-center justify-center gap-2">
            Sign In
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <p className="text-center text-zinc-500 text-sm mt-8">
          Don&apos;t have an account?{" "}
          <a href="#" className="text-white font-bold hover:text-red-500 transition-colors">Sign up</a>
        </p>
      </div>
    </div>
  );
}
