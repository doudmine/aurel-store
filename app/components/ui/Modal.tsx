import type { ReactNode } from "react";

import { Dialog } from "~/components/ui/Dialog";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
};

export function Modal(props: ModalProps) {
  return <Dialog {...props} placement="center" />;
}
