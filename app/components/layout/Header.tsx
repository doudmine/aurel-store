import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { Menu, Search, ShoppingBag, X } from "lucide-react";

import { brand } from "~/data/brand";
import { primaryNavigation } from "~/data/navigation";
import { useCart } from "~/lib/cart";
import { useUIStore } from "~/store/ui";
import { Container } from "~/components/ui/Container";
import { MobileNav } from "~/components/layout/MobileNav";
import { cn } from "~/lib/cn";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const totalQuantity = useCart((state) => state.data.totalQuantity ?? 0);
  const setCartOpen = useUIStore((state) => state.setCartOpen);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/95 backdrop-blur-sm">
      <Container className="flex h-[72px] items-center justify-between gap-6">
        <Link
          to="/"
          className="font-display text-xl font-semibold tracking-[-0.04em]"
          aria-label={`${brand.name} — home`}
        >
          {brand.name}
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {primaryNavigation.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    cn(
                      "text-sm text-muted transition-colors hover:text-ink",
                      isActive && "text-ink",
                    )
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <Link
            to="/search"
            aria-label="Search"
            className="grid h-11 w-11 place-items-center rounded-full text-ink transition-colors hover:bg-surface"
          >
            <Search size={18} strokeWidth={1.5} aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            aria-label={`Open cart, ${totalQuantity} ${totalQuantity === 1 ? "item" : "items"}`}
            className="relative grid h-11 w-11 place-items-center rounded-full text-ink transition-colors hover:bg-surface"
          >
            <ShoppingBag size={18} strokeWidth={1.5} aria-hidden="true" />
            {totalQuantity > 0 ? (
              <span className="absolute right-1 top-1 grid h-4 min-w-4 place-items-center rounded-full bg-accent px-1 text-[10px] font-semibold text-white">
                {totalQuantity}
              </span>
            ) : null}
          </button>
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
            className="grid h-11 w-11 place-items-center rounded-full text-ink transition-colors hover:bg-surface lg:hidden"
          >
            {menuOpen ? (
              <X size={20} strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Menu size={20} strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>
        </div>
      </Container>

      <MobileNav
        open={menuOpen}
        items={primaryNavigation}
        onNavigate={() => setMenuOpen(false)}
      />
    </header>
  );
}
