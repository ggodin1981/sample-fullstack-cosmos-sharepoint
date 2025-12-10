import React, { useState } from "react";
import type { Product } from "../App";

interface Props {
  initial: Product | null;
  onSubmit: (model: Product) => Promise<void> | void;
  onCancel: () => void;
}

export const ProductForm: React.FC<Props> = ({ initial, onSubmit, onCancel }) => {
  const [model, setModel] = useState<Product>(
    initial ?? {
      name: "",
      sku: "",
      price: 0,
      stock: 0,
      category: ""
    }
  );
  const [saving, setSaving] = useState(false);

  const handleChange = (field: keyof Product, value: string) => {
    setModel((m) => ({
      ...m,
      [field]:
        field === "price"
          ? Number(value)
          : field === "stock"
          ? Number(value)
          : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSubmit(model);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form className="form-grid" onSubmit={handleSubmit}>
      <div className="form-field">
        <label>Name</label>
        <input
          required
          value={model.name}
          onChange={(e) => handleChange("name", e.target.value)}
          placeholder="e.g. Matte Lipstick"
        />
      </div>

      <div className="form-field">
        <label>SKU</label>
        <input
          required
          value={model.sku}
          onChange={(e) => handleChange("sku", e.target.value)}
          placeholder="e.g. SKU-ML-001"
        />
      </div>

      <div className="form-field">
        <label>Category</label>
        <input
          value={model.category}
          onChange={(e) => handleChange("category", e.target.value)}
          placeholder="e.g. Cosmetics"
        />
      </div>

      <div className="form-field">
        <label>Price (₱)</label>
        <input
          required
          type="number"
          min={0}
          step={0.01}
          value={model.price}
          onChange={(e) => handleChange("price", e.target.value)}
        />
      </div>

      <div className="form-field">
        <label>Stock</label>
        <input
          required
          type="number"
          min={0}
          value={model.stock}
          onChange={(e) => handleChange("stock", e.target.value)}
        />
      </div>

      <div className="form-actions">
        <button type="submit" className="btn-primary" disabled={saving}>
          {saving ? "Saving..." : initial ? "Update Product" : "Add Product"}
        </button>
        {initial && (
          <button
            type="button"
            className="btn-ghost"
            onClick={onCancel}
            disabled={saving}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};