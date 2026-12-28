// @vitest-environment jsdom
import { test, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { store } from "./store.js";
import Shop from "./Shop.jsx";

test("shows products from the API", async () => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
    json: async () => [{ id: 1, name: "Laptop", price: 900 }],
  }));
  render(<Provider store={store}><Shop /></Provider>);
  expect(await screen.findByText("Laptop")).toBeDefined();
  expect(screen.getByText("900")).toBeDefined();
});
