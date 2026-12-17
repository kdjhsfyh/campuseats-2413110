import { memo, useState } from "react";

function MenuItem({ item, onAdd, isOpen = true }) {
  const [isAdded, setIsAdded] = useState(false);

  const handleAdd = () => {
    if (!isOpen || !item.available) return;
    onAdd(item);
    setIsAdded(true);

    setTimeout(() => {
      setIsAdded(false);
    }, 1000);
  };

  return (
    <div className="card">
      {item.photoUrl ? (
        <img className="photo" src={item.photoUrl} alt={item.name} />
      ) : (
        <div className="photo-placeholder">
          {item.name?.charAt(0).toUpperCase() || "?"}
        </div>
      )}

      <span className="tag">{item.category}</span>

      <h3>{item.name}</h3>
      <p className="muted">{item.description}</p>

      <p className="price">RM {item.price.toFixed(2)}</p>

      <button
        type="button"
        className={`btn ${isAdded ? "btn-added" : ""}`}
        onClick={handleAdd}
        disabled={!isOpen || !item.available}
      >
        {!isOpen
          ? "Shop closed"
          : !item.available
            ? "Unavailable"
            : isAdded
              ? "Added !"
              : "Add to cart"}
      </button>
    </div>
  );
}

export default memo(MenuItem);
