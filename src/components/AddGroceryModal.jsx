import { useState } from "react";
import { useCreateGroceryMutation } from "../feature/grocery/groceryapi";
import {Plus, X, Loader2, AlertCircle, } from 'lucide-react';


  const PRIORITY_STYLES = {
  high: 'bg-red-100 text-red-700 border-red-200',
  medium: 'bg-amber-100 text-amber-700 border-amber-200',
  low: 'bg-emerald-100 text-emerald-700 border-emerald-200',
};

export const AddGroceryModel = ({ categories, onClose }) => {
  const [createGrocery, { isLoading }] = useCreateGroceryMutation();
  const [form, setForm] = useState({
    name: "",
    category_id: "",
    quantity: 1,
    unit: "piece",
    purchased: false,
    due_date: "",
    notes: "",
    priority: "medium",
  });
  const [error, setError] = useState("");

  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = async () => {
    if (!form.name.trim()) {
      setError("Name is required");
      return;
    }
    if (!form.category_id) {
      setError("Category is required");
      return;
    }
    setError("");
    try {
      const body = {
        ...form,
        quantity: Number(form.quantity),
        due_date: form.due_date
          ? new Date(form.due_date).toISOString()
          : undefined,
      };
      await createGrocery(body).unwrap();
      onClose();
    } catch (e) {
      setError(e?.data?.message || "Failed to create item");
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.4)", backdropFilter: "blur(4px)" }}
    >
      <div
        className="w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden"
        style={{ maxHeight: "90vh", overflowY: "auto" }}
      >
        <div className="flex items-center justify-between px-5 pt-5 pb-3">
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "1.2rem",
              fontWeight: 700,
              color: "#1a2e1f",
            }}
          >
            Add Grocery Item
          </h2>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition"
          >
            <X size={16} />
          </button>
        </div>

        <div className="px-5 pb-5 space-y-3">
          {error && (
            <div className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-xl px-3 py-2 flex items-center gap-2">
              <AlertCircle size={13} /> {error}
            </div>
          )}

          <Field label="Item Name *">
            <input
              type="text"
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
              placeholder="e.g. Brown Bread"
              className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-green-300 bg-gray-50"
            />
          </Field>

          <Field label="Category *">
            <select
              value={form.category_id}
              onChange={(e) => set("category_id", e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-green-300 bg-gray-50"
            >
              <option value="">Select category</option>
              {categories.map((c) => (
                <option key={c._id} value={c._id}>
                  {c.name}
                </option>
              ))}
            </select>
          </Field>

          <div className="grid grid-cols-2 gap-3">
            <Field label="Quantity">
              <input
                type="number"
                min={1}
                value={form.quantity}
                onChange={(e) => set("quantity", e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-green-300 bg-gray-50"
              />
            </Field>
            <Field label="Unit">
              <select
                value={form.unit}
                onChange={(e) => set("unit", e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-green-300 bg-gray-50"
              >
                {[
                  "piece",
                  "kg",
                  "g",
                  "litre",
                  "ml",
                  "packet",
                  "dozen",
                  "bottle",
                  "box",
                  "can",
                ].map((u) => (
                  <option key={u} value={u}>
                    {u}
                  </option>
                ))}
              </select>
            </Field>
          </div>

          <Field label="Priority">
            <div className="flex gap-2">
              {["low", "medium", "high"].map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => set("priority", p)}
                  className={`flex-1 py-2 rounded-xl text-xs font-semibold border transition capitalize ${form.priority === p ? PRIORITY_STYLES[p] + " scale-105 shadow-sm" : "border-gray-200 text-gray-500 hover:bg-gray-50"}`}
                >
                  {p}
                </button>
              ))}
            </div>
          </Field>

          <Field label="Due Date">
            <input
              type="datetime-local"
              value={form.due_date}
              onChange={(e) => set("due_date", e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-green-300 bg-gray-50"
            />
          </Field>

          <Field label="Notes">
            <textarea
              value={form.notes}
              onChange={(e) => set("notes", e.target.value)}
              rows={2}
              placeholder="Any special instructions…"
              className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-green-300 bg-gray-50 resize-none"
            />
          </Field>

          <div className="flex gap-3 pt-1">
            <button
              onClick={onClose}
              className="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50 transition"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              disabled={isLoading}
              className="flex-1 py-2.5 rounded-xl text-white text-sm font-semibold shadow transition hover:scale-105 active:scale-95 disabled:opacity-60 flex items-center justify-center gap-2"
              style={{
                background: "linear-gradient(135deg, #2d7a4f, #4caf82)",
              }}
            >
              {isLoading ? (
                <Loader2 size={15} className="animate-spin" />
              ) : (
                <Plus size={15} />
              )}
              {isLoading ? "Adding…" : "Add Item"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};


function Field({ label, children }) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">{label}</label>
      {children}
    </div>
  );
}