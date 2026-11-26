import type { ReactNode } from "react";

import { Dialog } from "~/components/ui/Dialog";

type DrawerProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
};

export function Drawer(props: DrawerProps) {
  return <Dialog {...props} placement="right" />;
}
