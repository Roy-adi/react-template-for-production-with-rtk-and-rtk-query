import { useSearchParams } from "react-router-dom";
import { useState } from "react";
import { useDebounce } from "../hooks/useDebounce";
import {
  Search,
  SlidersHorizontal,
  Plus,
  ShoppingCart,
  ChevronDown,
  X,
  Loader2,
  Package,
} from "lucide-react";
import Pagination from "../components/common/Pagination";
import { buildQueryParams } from "../utils/queryBuilder";
import { useGetGroceriesQuery } from "../feature/grocery/groceryapi";
import { useGetCategoriesQuery } from "../feature/categories/categoriesapi";
import { GroceryCard } from "../components/GroceryCard";
import { AddGroceryModel } from "../components/AddGroceryModal";

export default function GroceryPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [showAddModal, setShowAddModal] = useState(false);
  const debouncedSearch = useDebounce(search);

  const filters = {
    category_id: searchParams.get("category_id") || "",
    search: debouncedSearch,
    sort: searchParams.get("sort") || "",
    sortOrder: searchParams.get("sortOrder") || "",
    priority: searchParams.get("priority") || "",
    page: Number(searchParams.get("page")) || 1,
    limit: 10,
  };

  const queryParams = buildQueryParams(filters);
  const {
    data: groceryResponse,
    isLoading,
    isFetching,
  } = useGetGroceriesQuery(queryParams);
  const { data: categoriesResponse } = useGetCategoriesQuery();

  const groceryList = groceryResponse?.data?.items || [];
  const pagination = groceryResponse?.data?.pagination || {};
  const categories = categoriesResponse?.data?.categories || [];

  const updateParams = (newParams) => {
    const current = Object.fromEntries(searchParams);
    const updated = { ...current, ...newParams };
    // reset to page 1 on filter change (unless explicitly changing page)
    if (!("page" in newParams)) updated.page = "1";
    // remove empty params
    Object.keys(updated).forEach((k) => {
      if (!updated[k]) delete updated[k];
    });
    setSearchParams(updated);
  };

  const clearFilters = () => {
    setSearch("");
    setSearchParams({});
  };

  const hasActiveFilters =
    filters.category_id || filters.priority || filters.sort || debouncedSearch;

  return (
    <div
      className="min-h-screen"
      style={{
        background: "linear-gradient(135deg, #f8f4ef 0%, #eef2f7 100%)",
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      <link
        href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Playfair+Display:wght@600;700&display=swap"
        rel="stylesheet"
      />

      {/* Header */}
      <header
        className="sticky top-0 z-30 backdrop-blur-md border-b border-white/60"
        style={{ background: "rgba(248,244,239,0.85)" }}
      >
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center shadow-md"
              style={{
                background: "linear-gradient(135deg, #2d7a4f, #4caf82)",
              }}
            >
              <ShoppingCart size={18} className="text-white" />
            </div>
            <h1
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "1.4rem",
                fontWeight: 700,
                color: "#1a2e1f",
              }}
            >
              Grocery List
            </h1>
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-white text-sm font-semibold shadow-lg transition-all hover:scale-105 hover:shadow-xl active:scale-95"
            style={{ background: "linear-gradient(135deg, #2d7a4f, #4caf82)" }}
          >
            <Plus size={16} />
            Add Item
          </button>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 py-6 space-y-5">
        {/* Search + Filters */}
        <div className="bg-white/80 backdrop-blur rounded-2xl shadow-sm border border-white/80 p-4 space-y-3">
          {/* Search bar */}
          <div className="relative">
            <Search
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              placeholder="Search groceries…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-300 focus:border-transparent transition"
            />
          </div>

          {/* Filter row */}
          <div className="flex flex-wrap gap-2 items-center">
            <div className="flex items-center gap-1.5 text-xs text-gray-500 font-medium">
              <SlidersHorizontal size={13} />
              Filters:
            </div>

            {/* Category */}
            <div className="relative">
              <select
                value={filters.category_id}
                onChange={(e) => updateParams({ category_id: e.target.value })}
                className="appearance-none pl-3 pr-7 py-1.5 rounded-lg border border-gray-200 bg-white text-xs font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-green-300 cursor-pointer"
              >
                <option value="">All Categories</option>
                {categories.map((c) => (
                  <option key={c._id} value={c._id}>
                    {c.name}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={11}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
              />
            </div>

            {/* Priority */}
            <div className="relative">
              <select
                value={filters.priority}
                onChange={(e) => updateParams({ priority: e.target.value })}
                className="appearance-none pl-3 pr-7 py-1.5 rounded-lg border border-gray-200 bg-white text-xs font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-green-300 cursor-pointer"
              >
                <option value="">All Priority</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
              <ChevronDown
                size={11}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
              />
            </div>

            {/* Sort */}
            <div className="relative">
              <select
                value={`${filters.sort}_${filters.sortOrder}`}
                onChange={(e) => {
                  const [sort, sortOrder] = e.target.value.split("_");
                  updateParams({ sort, sortOrder });
                }}
                className="appearance-none pl-3 pr-7 py-1.5 rounded-lg border border-gray-200 bg-white text-xs font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-green-300 cursor-pointer"
              >
                <option value="_">Sort By</option>
                <option value="createdAt_desc">Newest First</option>
                <option value="createdAt_asc">Oldest First</option>
                <option value="due_date_asc">Due Date ↑</option>
                <option value="due_date_desc">Due Date ↓</option>
              </select>
              <ChevronDown
                size={11}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
              />
            </div>

            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-red-50 text-red-600 text-xs font-medium hover:bg-red-100 transition"
              >
                <X size={11} /> Clear
              </button>
            )}
          </div>
        </div>

        {/* Stats bar */}
        {pagination.total !== undefined && (
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Package size={14} />
            <span>
              <strong className="text-gray-800">{pagination.total}</strong> item
              {pagination.total !== 1 ? "s" : ""} found
            </span>
            {isFetching && (
              <Loader2 size={13} className="animate-spin text-green-600 ml-1" />
            )}
          </div>
        )}

        {/* List */}
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400 gap-3">
            <Loader2 size={32} className="animate-spin text-green-500" />
            <p className="text-sm">Loading groceries…</p>
          </div>
        ) : groceryList.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400 gap-3">
            <ShoppingCart size={36} className="opacity-30" />
            <p className="text-sm font-medium">No items found</p>
            <p className="text-xs text-gray-400">
              Try adjusting your filters or add a new item
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {groceryList.map((item) => (
              <GroceryCard key={item._id} item={item} />
            ))}
          </div>
        )}

        {/* Pagination */}
        {pagination.totalPages > 1 && (
          <Pagination
            currentPage={filters.page}
            totalPages={pagination.totalPages}
            onPageChange={(page) => updateParams({ page: String(page) })}
          />
        )}
      </div>

      {/* Add Modal */}
      {showAddModal && (
        <AddGroceryModel
          categories={categories}
          onClose={() => setShowAddModal(false)}
        />
      )}
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
        {label}
      </label>
      {children}
    </div>
  );
}
