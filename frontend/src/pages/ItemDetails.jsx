import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import StatusBadge from "../components/StatusBadge";
import { deleteItem, getItem, updateItem } from "../services/item.service";

function ItemDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [error, setError] = useState("");
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    getItem(id)
      .then(setItem)
      .catch((err) => setError(err.message));
  }, [id]);

  const changeStatus = async (status) => {
    setUpdating(true);
    setError("");
    try {
      const updated = await updateItem(id, { status });
      setItem(updated);
    } catch (err) {
      setError(err.message);
    } finally {
      setUpdating(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Delete this item report?")) return;
    try {
      await deleteItem(id);
      navigate("/browse");
    } catch (err) {
      setError(err.message);
    }
  };

  if (error) return <p className="error">{error}</p>;
  if (!item) return <p>Loading item details...</p>;

  return (
    <section className="details-card">
      <div className="card-heading">
        <h1>{item.itemName}</h1>
        <StatusBadge status={item.status} />
      </div>
      <p className="description">{item.description}</p>
      <dl className="details-grid">
        <dt>Report type</dt><dd>{item.reportType}</dd>
        <dt>Category</dt><dd>{item.category}</dd>
        <dt>Location</dt><dd>{item.location}</dd>
        <dt>Report date</dt><dd>{new Date(item.reportDate).toLocaleDateString()}</dd>
        <dt>Student name</dt><dd>{item.studentName}</dd>
        <dt>Roll number</dt><dd>{item.rollNumber}</dd>
        <dt>Contact email</dt><dd>{item.contactEmail}</dd>
      </dl>
      <div className="status-actions">
        <button disabled={updating || item.status === "Claimed"} onClick={() => changeStatus("Claimed")}>
          Mark Claimed
        </button>
        <button disabled={updating || item.status === "Returned"} onClick={() => changeStatus("Returned")}>
          Mark Returned
        </button>
        <button className="danger" onClick={handleDelete}>Delete Report</button>
      </div>
    </section>
  );
}

export default ItemDetails;
