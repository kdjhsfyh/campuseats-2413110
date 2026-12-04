import { describe, it, expect } from "vitest";
import { searchMenuItems } from "../features.js";

const menuItems = [
  { id: "1", name: "Chicken Rice" },
  { id: "2", name: "Beef Burger" },
  { id: "3", name: "Chicken Soup" },
];

describe("searchMenuItems", () => {
  it("finds menu items by a partial name, ignoring letter case", () => {
    expect(searchMenuItems(menuItems, "CHICK")).toEqual([
      menuItems[0],
      menuItems[2],
    ]);
  });

  it("returns an empty array when no menu item matches", () => {
    expect(searchMenuItems(menuItems, "pizza")).toEqual([]);
  });

  it("returns the full menu when the search term is empty", () => {
    expect(searchMenuItems(menuItems, "  ")).toEqual(menuItems);
  });
});
