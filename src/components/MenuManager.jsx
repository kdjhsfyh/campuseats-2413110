import { useState } from "react";
import { useOnlineStatus } from "../hooks/useOnlineStatus.js";
import { useSubscription } from "../hooks/useSubscription.js";
import {
  subscribeToMenu,
  addMenuItem,
  setItemAvailable,
  updateMenuItemPhoto,
  updateMenuItemKeywords,
  deleteMenuItem,
} from "../services/vendors.js";
import { Loading } from "./Status.jsx";

function MenuManager({ vendorId }) {
  const {
    data: items,
    loading,
    error,
  } = useSubscription(subscribeToMenu, [vendorId], []);

  const [values, setValues] = useState({
    name: "",
    description: "",
    category: "",
    price: "",
    photoUrl: "",
  });

  const [message, setMessage] = useState("");
  const [note, setNote] = useState("");
  const online = useOnlineStatus();
  const [photoInputs, setPhotoInputs] = useState({});
  const [keywordInputs, setKeywordInputs] = useState({});

  function handleChange(e) {
    setValues((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  }

  async function handleAdd(e) {
    e.preventDefault();
    setMessage("");

    if (
      !values.name.trim() ||
      !values.description.trim() ||
      !values.category.trim() ||
      values.price === "" ||
      !Number.isFinite(Number(values.price)) ||
      Number(values.price) <= 0
    ) {
      setMessage("Please enter valid details for all fields.");
      return;
    }

    setNote("");

    const item = {
      name: values.name.trim(),
      description: values.description.trim(),
      category: values.category.trim(),
      price: Number(values.price),
      photoUrl: values.photoUrl.trim(),
    };

    // Save locally when offline. Firestore will sync when reconnected.
    if (!online) {
      addMenuItem(vendorId, item).catch((err) =>
        console.error("Could not save menu item:", err),
      );

      setValues({
        name: "",
        description: "",
        category: "",
        price: "",
        photoUrl: "",
      });

      setNote("Saved on this device. It will sync when you are back online.");
      return;
    }

    try {
      await addMenuItem(vendorId, item);

      setValues({
        name: "",
        description: "",
        category: "",
        price: "",
        photoUrl: "",
      });

      setMessage("Menu item added successfully");
    } catch (err) {
      setMessage(`Could not add item: ${err.message}`);
    }
  }

  async function handleAvailability(item) {
    try {
      await setItemAvailable(vendorId, item.id, !item.available);
    } catch (err) {
      setMessage(`Could not update item: ${err.message}`);
    }
  }

  async function handleSavePhoto(item, photoUrl) {
    setMessage("");

    try {
      await updateMenuItemPhoto(vendorId, item.id, photoUrl);

      setPhotoInputs((prev) => ({
        ...prev,
        [item.id]: photoUrl,
      }));

      setMessage(
        photoUrl.trim()
          ? `${item.name} photo updated.`
          : `${item.name} photo removed.`,
      );
    } catch (err) {
      setMessage(`Could not update photo: ${err.message}`);
    }
  }

  async function handleSaveKeywords(item, keywords) {
    setMessage("");

    try {
      await updateMenuItemKeywords(vendorId, item, keywords);

      setKeywordInputs((prev) => ({
        ...prev,
        [item.id]: keywords,
      }));

      setMessage(`${item.name} keywords updated successfully.`);
    } catch (err) {
      setMessage(`Could not update keywords: ${err.message}`);
    }
  }

  async function handleDelete(item) {
    if (!window.confirm(`Delete ${item.name}?`)) return;

    try {
      await deleteMenuItem(vendorId, item.id);
      setMessage("Menu item deleted.");
    } catch (err) {
      setMessage(`Could not delete item: ${err.message}`);
    }
  }

  if (loading) return <Loading />;

  return (
    <section className="vendor-menu-section">
      <div className="vendor-existing-menu">
        <h2>Existing menu items</h2>

        {error && <p className="field-error">{error}</p>}
        {message && <p className="vendor-message">{message}</p>}

        {items.length === 0 ? (
          <p className="muted">No menu items yet.</p>
        ) : (
          <div className="vendor-menu-grid">
            {items.map((item) => (
              <article className="card vendor-menu-card" key={item.id}>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <p>Category: {item.category}</p>
                <p>Price: RM {Number(item.price).toFixed(2)}</p>

                <details className="menu-extra-controls">
                  <summary>Manage photo & keywords</summary>

                  <label htmlFor={`photo-${item.id}`}>Photo link</label>
                  <input
                    id={`photo-${item.id}`}
                    type="url"
                    value={photoInputs[item.id] ?? item.photoUrl ?? ""}
                    onChange={(e) =>
                      setPhotoInputs((prev) => ({
                        ...prev,
                        [item.id]: e.target.value,
                      }))
                    }
                    placeholder="Paste an image URL"
                  />

                  <div className="vendor-menu-actions">
                    <button
                      type="button"
                      className="btn"
                      onClick={() =>
                        handleSavePhoto(
                          item,
                          photoInputs[item.id] ?? item.photoUrl ?? "",
                        )
                      }
                    >
                      Save photo
                    </button>

                    {(photoInputs[item.id] ?? item.photoUrl) && (
                      <button
                        type="button"
                        className="btn btn-delete"
                        onClick={() => handleSavePhoto(item, "")}
                      >
                        Remove photo
                      </button>
                    )}
                  </div>

                  <label htmlFor={`keywords-${item.id}`}>Search keywords</label>

                  <input
                    id={`keywords-${item.id}`}
                    type="text"
                    value={
                      keywordInputs[item.id] ?? item.keywords?.join(", ") ?? ""
                    }
                    onChange={(e) =>
                      setKeywordInputs((prev) => ({
                        ...prev,
                        [item.id]: e.target.value,
                      }))
                    }
                    placeholder="e.g. chicken, spicy, lunch"
                  />

                  <button
                    type="button"
                    className="btn"
                    onClick={() =>
                      handleSaveKeywords(
                        item,
                        keywordInputs[item.id] ??
                          item.keywords?.join(", ") ??
                          "",
                      )
                    }
                  >
                    Save keywords
                  </button>
                </details>

                <p>
                  Availability:{" "}
                  <strong>
                    {item.available ? "Available" : "Unavailable"}
                  </strong>
                </p>

                <div className="vendor-menu-actions">
                  <button
                    type="button"
                    className="btn"
                    onClick={() => handleAvailability(item)}
                  >
                    {item.available ? "Mark unavailable" : "Mark available"}
                  </button>

                  <button
                    type="button"
                    className="btn btn-delete"
                    onClick={() => handleDelete(item)}
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      <div className="vendor-add-menu">
        <form className="card form vendor-add-form" onSubmit={handleAdd}>
          <h2>Add a menu item</h2>

          <label htmlFor="item-name">Item name</label>
          <input
            id="item-name"
            name="name"
            value={values.name}
            onChange={handleChange}
            placeholder="e.g. Chicken Rice"
          />

          <label htmlFor="item-description">Description</label>
          <input
            id="item-description"
            name="description"
            value={values.description}
            onChange={handleChange}
            placeholder="Describe your item"
          />

          <label htmlFor="item-category">Category</label>
          <input
            id="item-category"
            name="category"
            value={values.category}
            onChange={handleChange}
            placeholder="e.g. Rice"
          />

          <label htmlFor="item-price">Price (RM)</label>
          <input
            id="item-price"
            name="price"
            type="number"
            min="0.01"
            step="0.01"
            value={values.price}
            onChange={handleChange}
            placeholder="e.g. 6.50"
          />

          <label htmlFor="item-photo">Photo link (optional)</label>
          <input
            id="item-photo"
            name="photoUrl"
            type="url"
            value={values.photoUrl}
            onChange={handleChange}
            placeholder="Paste an image URL"
          />

          {note && (
            <p className="pending-note" role="status">
              {note}
            </p>
          )}
          <button type="submit" className="btn">
            Add item
          </button>
        </form>
      </div>
    </section>
  );
}

export default MenuManager;
