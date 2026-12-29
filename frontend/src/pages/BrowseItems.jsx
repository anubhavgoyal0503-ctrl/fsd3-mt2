import { useEffect, useMemo, useState } from "react";
import ItemList from "../components/ItemList";
import { deleteItem, getItems } from "../services/item.service";

function BrowseItems() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [type, setType] = useState("All");
  const [category, setCategory] = useState("All");
  const [error, setError] = useState("");

  const loadItems = () => {
    getItems()
      .then(setItems)
      .catch((err) => setError(err.message));
  };

  useEffect(loadItems, []);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return items.filter(
      (item) =>
        (!query || item.itemName.toLowerCase().includes(query)) &&
        (type === "All" || item.reportType === type) &&
        (category === "All" || item.category === category)
    );
  }, [items, search, type, category]);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this item report?")) return;
    try {
      await deleteItem(id);
      setItems((current) => current.filter((item) => item._id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section>
      <h1>Browse Items</h1>
      {error && <p className="error">{error}</p>}
      <div className="filter-bar">
        <input
          placeholder="Search by item name"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <select value={type} onChange={(event) => setType(event.target.value)}>
          <option>All</option>
          <option>Lost</option>
          <option>Found</option>
        </select>
        <select value={category} onChange={(event) => setCategory(event.target.value)}>
          <option>All</option>
          <option>Electronics</option>
          <option>ID Card</option>
          <option>Books</option>
          <option>Bags</option>
          <option>Accessories</option>
          <option>Other</option>
        </select>
      </div>
      <ItemList items={filtered} onDelete={handleDelete} />
    </section>
  );
}

export default BrowseItems;
