import React, { useEffect, useState } from "react";
import axios from "axios";
import { ProductForm } from "./components/ProductForm";
import { ProductTable } from "./components/ProductTable";

export interface Product {
  id?: string;
  name: string;
  sku: string;
  price: number;
  stock: number;
  category: string;
  createdAt?: string;
  updatedAt?: string;
}

export default function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [selected, setSelected] = useState<Product | null>(null);
  const [loading, setLoading] = useState(false);

  const loadProducts = async () => {
    setLoading(true);
    try {
      const res = await axios.get<Product[]>("/api/products");
      setProducts(res.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleCreateOrUpdate = async (model: Product) => {
    if (model.id) {
      await axios.put(`/api/products/${model.id}`, model);
    } else {
      await axios.post("/api/products", model);
    }
    setSelected(null);
    await loadProducts();
  };

  const handleEdit = (p: Product) => {
    setSelected(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (p: Product) => {
    if (!confirm(`Delete product "${p.name}"?`)) return;
    await axios.delete(`/api/products/${p.id}`);
    await loadProducts();
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <header className="border-b border-slate-800 bg-slate-900/60 backdrop-blur">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-semibold tracking-tight">
              StockOnHand2Cash Inventory
            </h1>
            <p className="text-xs text-slate-400">
              Demo CRUD dashboard • C# + Azure Cosmos DB + React + TypeScript
            </p>
          </div>
          <div className="text-xs text-right text-slate-400">
            <div>Author: <span className="font-medium text-slate-200">Gregorio Godin Jr.</span></div>
            <div>Software Developer</div>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <div className="max-w-6xl mx-auto px-4 py-6 grid md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.2fr)] gap-6">
          <section>
            <div className="card">
              <div className="card-header">
                <h2 className="card-title">
                  {selected ? "Edit Product" : "Add New Product"}
                </h2>
                <p className="card-subtitle">
                  Manage catalog items with live sync to the Cosmos DB-backed API.
                </p>
              </div>
              <div className="card-body">
                <ProductForm
                  key={selected?.id ?? "new"}
                  initial={selected}
                  onSubmit={handleCreateOrUpdate}
                  onCancel={() => setSelected(null)}
                />
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <div className="card">
              <div className="card-header flex items-center justify-between">
                <div>
                  <h2 className="card-title">Inventory Overview</h2>
                  <p className="card-subtitle">
                    Recent products. Click a row to edit or delete.
                  </p>
                </div>
                <button
                  className="btn-secondary text-xs"
                  onClick={loadProducts}
                  disabled={loading}
                >
                  {loading ? "Refreshing..." : "Refresh"}
                </button>
              </div>
              <div className="card-body p-0">
                <ProductTable
                  products={products}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              </div>
            </div>

            <div className="card">
              <div className="card-header">
                <h2 className="card-title">Live Metrics (demo)</h2>
                <p className="card-subtitle">
                  Simple stats that you can extend with charts (e.g., Recharts).
                </p>
              </div>
              <div className="card-body">
                <div className="metrics-grid">
                  <div className="metric">
                    <div className="metric-label">Total Products</div>
                    <div className="metric-value">{products.length}</div>
                  </div>
                  <div className="metric">
                    <div className="metric-label">Total Stock</div>
                    <div className="metric-value">
                      {products.reduce((sum, p) => sum + p.stock, 0)}
                    </div>
                  </div>
                  <div className="metric">
                    <div className="metric-label">Inventory Value</div>
                    <div className="metric-value">
                      ₱
                      {products
                        .reduce((sum, p) => sum + p.stock * p.price, 0)
                        .toLocaleString()}
                    </div>
                  </div>
                  <div className="metric">
                    <div className="metric-label">Categories</div>
                    <div className="metric-value">
                      {Array.from(new Set(products.map((p) => p.category))).length}
                    </div>
                  </div>
                </div>
                <p className="mt-3 text-xs text-slate-500">
                  You can mention in the interview that these metrics would normally be
                  driven by analytical queries on Cosmos DB or Azure Data Explorer.
                </p>
              </div>
            </div>
          </section>
        </div>
      </main>

      <footer className="border-t border-slate-800 text-xs text-slate-500">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap gap-2 items-center justify-between">
          <span>Built with React + TypeScript + Vite</span>
          <span>Backend: .NET 8 Minimal API • Azure Cosmos DB • Ready for Cloudflare proxy</span>
        </div>
      </footer>
    </div>
  );
}