import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router";
import { beforeEach, expect, test, vi } from "vitest";
import Header from "../components/layout/Header";
import { useCartStore } from "../stores/useCartStore";
import { useToastStore } from "../stores/useToastStore";
import type { CartProduct } from "../types/cart";
import CartPage from "./CartPage";
import CheckoutSuccessPage from "./CheckoutSuccessPage";

const toyCar: CartProduct = {
  id: "toy-car",
  title: "Toy car",
  price: 99.99,
  discountedPrice: 79.99,
  image: { url: "/toy-car.jpg", alt: "Toy car" },
};

beforeEach(() => {
  useCartStore.getState().clearCart();
  useToastStore.getState().clearToast();
});

function renderCart() {
  render(
    <MemoryRouter initialEntries={["/cart"]}>
      <Header isSearchOpen={false} onToggleSearch={() => {}} />
      <Routes>
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout/success" element={<CheckoutSuccessPage />} />
      </Routes>
    </MemoryRouter>,
  );
}

test("adds the same product twice as one cart line with quantity two", () => {
  const { addItem } = useCartStore.getState();

  addItem(toyCar);
  addItem(toyCar);
  renderCart();

  expect(screen.getAllByRole("listitem")).toHaveLength(1);
  const quantity = screen.getByRole<HTMLInputElement>("textbox");

  expect(quantity.value).toBe("2");
});

test("updates the discounted total and header count when quantity changes or an item is removed", () => {
  useCartStore.getState().addItem(toyCar);
  renderCart();

  fireEvent.click(
    screen.getByRole("button", { name: "Increase quantity for Toy car" }),
  );

  const cartLink = screen.getByRole("link", { name: "View cart, 2 items" });

  expect(cartLink.textContent).toBe("2");
  expect(screen.getByText(/^159,98\s*kr$/)).toBeTruthy();

  fireEvent.click(
    screen.getByRole("button", { name: "Decrease quantity for Toy car" }),
  );

  expect(screen.getByRole("link", { name: "View cart, 1 item" })).toBeTruthy();

  fireEvent.click(
    screen.getByRole("button", { name: "Remove Toy car from cart" }),
  );

  expect(screen.getByText("Your cart is empty.")).toBeTruthy();
  expect(screen.getByRole("link", { name: "View cart, 0 items" })).toBeTruthy();
});

test("clears the cart when checkout is completed", () => {
  useCartStore.getState().addItem(toyCar);
  renderCart();

  fireEvent.click(screen.getByRole("button", { name: "Checkout" }));

  expect(
    screen.getByRole("heading", { name: "Checkout complete" }),
  ).toBeTruthy();
  fireEvent.click(screen.getByRole("link", { name: "View cart, 0 items" }));
  expect(screen.getByText("Your cart is empty.")).toBeTruthy();
});

test("uses the typed quantity before checkout without leaving the field", () => {
  useCartStore.getState().addItem(toyCar);
  renderCart();

  const quantity = screen.getByRole("textbox");

  quantity.focus();
  fireEvent.change(quantity, { target: { value: "3" } });

  expect(document.activeElement).toBe(quantity);
  expect(screen.getByRole("link", { name: "View cart, 3 items" })).toBeTruthy();
  expect(screen.getByText(/^239,97\s*kr$/)).toBeTruthy();

  fireEvent.click(screen.getByRole("button", { name: "Checkout" }));

  expect(
    screen.getByRole("heading", { name: "Checkout complete" }),
  ).toBeTruthy();
});

test("keeps the customer in the cart when checkout is clicked with an invalid quantity", () => {
  useCartStore.getState().addItem(toyCar);
  renderCart();

  const quantity = screen.getByRole("textbox");

  quantity.focus();
  fireEvent.change(quantity, { target: { value: "0" } });
  fireEvent.click(screen.getByRole("button", { name: "Checkout" }));

  expect(screen.getByRole("heading", { name: "Shopping cart" })).toBeTruthy();
  expect(screen.getByRole("alert").textContent).toContain(
    "Enter a whole number of at least 1.",
  );
  expect(screen.getByRole("link", { name: "View cart, 1 item" })).toBeTruthy();
});

test("preserves the cart when saving checkout fails and lets the customer retry", () => {
  useCartStore.getState().addItem(toyCar);
  renderCart();

  const savedCart = localStorage.getItem("veya-cart");
  const checkout = screen.getByRole("button", { name: "Checkout" });
  const save = vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
    throw new DOMException("Storage quota exceeded", "QuotaExceededError");
  });

  try {
    fireEvent.click(checkout);

    expect(screen.getByRole("alert").textContent).toContain(
      "Checkout could not be completed.",
    );
    expect(
      screen.getByRole("link", { name: "View cart, 1 item" }),
    ).toBeTruthy();
    expect(localStorage.getItem("veya-cart")).toBe(savedCart);
  } finally {
    save.mockRestore();
  }

  fireEvent.click(checkout);
  expect(
    screen.getByRole("heading", { name: "Checkout complete" }),
  ).toBeTruthy();
  expect(screen.getByRole("link", { name: "View cart, 0 items" })).toBeTruthy();
});
