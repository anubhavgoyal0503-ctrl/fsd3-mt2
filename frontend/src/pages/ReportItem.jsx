import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ItemForm from "../components/ItemForm";
import { createItem } from "../services/item.service";

function ReportItem() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (form) => {
    setSubmitting(true);
    setError("");
    try {
      await createItem(form);
      navigate("/browse");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section>
      <h1>Report a Lost or Found Item</h1>
      {error && <p className="error">{error}</p>}
      <ItemForm onSubmit={handleSubmit} submitting={submitting} />
    </section>
  );
}

export default ReportItem;
