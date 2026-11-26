import { createRef } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Drawer } from "~/components/ui/Drawer";
import { Modal } from "~/components/ui/Modal";

describe("Dialog primitives", () => {
  it("renders an accessible modal dialog", () => {
    render(
      <Modal open onClose={() => {}} title="A focused interruption">
        <p>Body copy</p>
      </Modal>,
    );

    const dialog = screen.getByRole("dialog");
    expect(dialog).toHaveAttribute("aria-modal", "true");
    expect(dialog).toHaveAccessibleName("A focused interruption");
  });

  it("closes on Escape and restores focus to the trigger", () => {
    const onClose = vi.fn();
    const triggerRef = createRef<HTMLButtonElement>();

    const tree = (open: boolean) => (
      <>
        <button ref={triggerRef} type="button">
          Open cart
        </button>
        <Drawer open={open} onClose={onClose} title="Cart">
          <p>Empty</p>
        </Drawer>
      </>
    );

    const { rerender } = render(tree(false));
    triggerRef.current?.focus();
    rerender(tree(true));

    expect(screen.getByRole("dialog")).toBeInTheDocument();
    fireEvent.keyDown(document, { key: "Escape" });
    expect(onClose).toHaveBeenCalledOnce();

    rerender(tree(false));
    expect(triggerRef.current).toHaveFocus();
  });

  it("keeps Tab focus inside the open dialog", async () => {
    const user = userEvent.setup();
    render(
      <Drawer open onClose={() => {}} title="Cart">
        <a href="/products">Continue shopping</a>
        <button type="button">Remove</button>
      </Drawer>,
    );

    const dialog = screen.getByRole("dialog");
    for (let step = 0; step < 5; step += 1) {
      await user.tab();
      expect(dialog).toContainElement(document.activeElement as HTMLElement);
    }
  });
});
