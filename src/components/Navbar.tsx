import { useAuthStore } from "@/store/useAuthStore";
import clsx from "clsx";
import { Link } from "react-router-dom";

type NavItemProps = {
  className?: string;
  children: React.ReactNode;
  to?: string;
};

export function BrandLogo({ className, children }: NavItemProps) {
  return (
    <Link to="/" className={clsx("text-2xl font-bold tracking-tight", className)}>
      {children}
    </Link>
  );
}

export function NavLinkItem({ to = "/", children }: NavItemProps) {
  return (
    <Link
      to={to}
      className="text-sm font-medium text-zinc-400 hover:text-white transition-colors px-3 py-1.5"
    >
      {children}
    </Link>
  );
}

export function Navbar() {
    const username = useAuthStore((state)=>state.user?.username);
    const isAuthenticated = useAuthStore((state)=>state.isAuthenticated);
    const logout = useAuthStore((state)=> state.logout);
    
  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-900 bg-black/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
        
        {/* Brand Logo */}
        <div className="flex items-center">
          <BrandLogo className="text-white">100x</BrandLogo>
          <BrandLogo className="text-[#00DD94]">Market</BrandLogo>
        </div>

        {/* Center Navigation Links */}
        <nav className="hidden md:flex items-center gap-2">
          <NavLinkItem to="/#markets">Markets</NavLinkItem>
          <NavLinkItem to="/">How it works</NavLinkItem>
          <NavLinkItem to="/">Learn</NavLinkItem>
          <NavLinkItem to="/">Help</NavLinkItem>
        </nav>

        {/* Auth Action Buttons */}
        {(isAuthenticated)? <div className="flex items-center gap-3 text-white">
            {username}
            <button
            onClick={logout}
            className="text-sm font-bold bg-[#00DD94] text-black px-4 py-2 rounded-xl hover:bg-[#00c584] transition-all shadow-sm shadow-[#00DD94]/20"
          >
            Logout
          </button>
        </div> :
        <div className="flex items-center gap-3">
          <Link
            to="/signin"
            className="text-sm font-semibold text-zinc-300 hover:text-white px-4 py-2 rounded-xl transition-colors"
          >
            Log in
          </Link>
          <Link
            to="/signup"
            className="text-sm font-bold bg-[#00DD94] text-black px-4 py-2 rounded-xl hover:bg-[#00c584] transition-all shadow-sm shadow-[#00DD94]/20"
          >
            Sign Up
          </Link>
        </div>}

      </div>
    </header>
  );
}
