import { NavLink } from "react-router";

import { Container } from "~/components/ui/Container";
import type { NavigationItem } from "~/data/navigation";

type MobileNavProps = {
  open: boolean;
  items: NavigationItem[];
  onNavigate: () => void;
};

export function MobileNav({ open, items, onNavigate }: MobileNavProps) {
  return (
    <div
      id="mobile-navigation"
      hidden={!open}
      className="border-t border-line bg-canvas lg:hidden"
    >
      <nav aria-label="Mobile">
        <Container className="py-6">
          <ul className="flex flex-col divide-y divide-line">
            {items.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  onClick={onNavigate}
                  className={({ isActive }) =>
                    `block py-4 font-display text-2xl transition-colors ${
                      isActive ? "text-accent" : "text-ink"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </Container>
      </nav>
    </div>
  );
}
