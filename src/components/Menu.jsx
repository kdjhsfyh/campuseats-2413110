import MenuItem from "./MenuItem.jsx";
import { useCart } from "../hooks/useCart.js";

function Menu({ items, isOpen = true, searchTerm = "" }) {
  const { addToCart } = useCart();

  if (items.length === 0) {
    if (searchTerm.trim()) {
      return (
        <div className="empty-search">
          <img
            src="/no-results.svg"
            alt="No search results"
            className="empty-search-image"
          />
          <h3>No food found!</h3>
          <p>Try searching for something else.</p>
        </div>
      );
    }

    return <p>No items on this menu yet.</p>;
  }

  return (
    <div className="grid">
      {items.map((item) => (
        <MenuItem key={item.id} item={item} onAdd={addToCart} isOpen={isOpen} />
      ))}
    </div>
  );
}

export default Menu;
