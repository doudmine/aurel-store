export type NavigationItem = {
  label: string;
  to: string;
};

export const primaryNavigation: NavigationItem[] = [
  { label: "Loudspeakers", to: "/collections/loudspeakers" },
  { label: "Amplification", to: "/collections/amplification" },
  { label: "Headphones", to: "/collections/headphones" },
  { label: "Journal", to: "/journal" },
  { label: "About", to: "/about" },
];

export const footerGroups: Array<{
  title: string;
  links: NavigationItem[];
}> = [
  {
    title: "Explore",
    links: [
      { label: "All products", to: "/products" },
      { label: "Collections", to: "/collections" },
      { label: "System builder", to: "/build" },
      { label: "Comparison", to: "/compare" },
    ],
  },
  {
    title: "House",
    links: [
      { label: "About AUREL", to: "/about" },
      { label: "Journal", to: "/journal" },
      { label: "Buying guides", to: "/guides/listening-room" },
      { label: "Contact", to: "/contact" },
    ],
  },
  {
    title: "Service",
    links: [
      { label: "Shipping & warranty", to: "/about" },
      { label: "Wishlist", to: "/wishlist" },
      { label: "Cart", to: "/cart" },
    ],
  },
];
