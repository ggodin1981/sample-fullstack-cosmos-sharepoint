import React from "react";
import type { Product } from "../App";

interface Props {
  products: Product[];
  onEdit: (p: Product) => void;
  onDelete: (p: Product) => void;
}

export const ProductTable: React.FC<Props> = ({
  products,
  onEdit,
  onDelete
}) => {
  if (!products.length) {
    return (
      <div className="p-4 text-sm text-slate-400">
        No products yet. Add your first item using the form on the left.
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table className="table">
        <thead>
          <tr>
            <th>Name / SKU</th>
            <th>Category</th>
            <th className="text-right">Price (₱)</th>
            <th className="text-right">Stock</th>
            <th className="text-right">Value</th>
            <th className="w-0"></th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => {
            const value = p.price * p.stock;
            return (
              <tr key={p.id} onClick={() => onEdit(p)}>
                <td>
                  <div className="font-medium">{p.name}</div>
                  <div className="text-xs text-slate-400">{p.sku}</div>
                </td>
                <td>{p.category || <span className="text-slate-500">—</span>}</td>
                <td className="text-right">
                  ₱{p.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </td>
                <td className="text-right">{p.stock}</td>
                <td className="text-right">
                  ₱{value.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </td>
                <td className="text-right">
                  <button
                    type="button"
                    className="btn-link text-xs"
                    onClick={(e) => {
                      e.stopPropagation();
                      onDelete(p);
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};