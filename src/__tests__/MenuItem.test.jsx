import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import MenuItem from "../components/MenuItem.jsx";

const item = {
  id: "x1",
  name: "Nasi Lemak Ayam",
  description: "Coconut rice with fried chicken",
  price: 7.5,
  category: "Rice",
  available: true,
};

describe("MenuItem", () => {
  it("displays the menu item name and price", () => {
    render(<MenuItem item={item} onAdd={vi.fn()} />);

    expect(screen.getByText("Nasi Lemak Ayam")).toBeInTheDocument();
    expect(screen.getByText("RM 7.50")).toBeInTheDocument();
  });

  it("calls onAdd when Add to cart is clicked", () => {
    const onAdd = vi.fn();

    render(<MenuItem item={item} onAdd={onAdd} />);

    fireEvent.click(screen.getByRole("button", { name: "Add to cart" }));

    expect(onAdd).toHaveBeenCalledWith(item);
  });

  it("disables the button when the item is unavailable", () => {
    render(<MenuItem item={{ ...item, available: false }} onAdd={vi.fn()} />);

    expect(screen.getByRole("button", { name: "Unavailable" })).toBeDisabled();
  });
  it("disables the button when the vendor shop is closed", () => {
    const onAdd = vi.fn();

    render(<MenuItem item={item} onAdd={onAdd} isOpen={false} />);

    const button = screen.getByRole("button", { name: "Shop closed" });

    expect(button).toBeDisabled();

    fireEvent.click(button);
    expect(onAdd).not.toHaveBeenCalled();
  });
});
