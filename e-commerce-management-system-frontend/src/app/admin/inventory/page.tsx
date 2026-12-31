
"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Package,
  Search,
  Plus,
  Minus,
  AlertTriangle,
  CheckCircle,
  XCircle,
  History,
  X,
  Boxes,
  RefreshCw,
} from "lucide-react";
import api from "@/lib/axios";

type StockStatus = "In Stock" | "Low Stock" | "Out of Stock";

interface InventoryProduct {
  productId: number;
  name: string;
  price: number | string;
  stockQuantity: number;
  imageUrl?: string;
  productCategory?: {
    categoryId: number;
    name: string;
  };
}

interface StockHistory {
  id: number;
  productName: string;
  previousStock: number;
  newStock: number;
  change: number;
  reason: string;
  date: string;
}

const LOW_STOCK_THRESHOLD = 10;

function getStockStatus(stock: number): StockStatus {
  if (stock === 0) return "Out of Stock";
  if (stock <= LOW_STOCK_THRESHOLD) return "Low Stock";
  return "In Stock";
}

export default function AdminInventoryPage() {
  const [products, setProducts] = useState<InventoryProduct[]>([]);
  const [history, setHistory] = useState<StockHistory[]>([]);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [selectedProduct, setSelectedProduct] =
    useState<InventoryProduct | null>(null);

  const [adjustment, setAdjustment] = useState({
    quantity: 1,
    action: "add" as "add" | "remove",
    reason: "New stock received",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Get JWT token
  const getToken = () => {
    if (typeof window === "undefined") return null;

    return (
      localStorage.getItem("access_token") ||
      sessionStorage.getItem("access_token")
    );
  };

  // Authorization headers
  const getHeaders = () => {
    const token = getToken();

    if (!token) {
      throw new Error("Please log in first.");
    }

    return {
      Authorization: `Bearer ${token}`,
    };
  };

  // Fetch products from PostgreSQL through NestJS
  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/products/all-product", {
        headers: getHeaders(),
      });

      const result = response.data;

      const productList = Array.isArray(result)
        ? result
        : Array.isArray(result?.data)
          ? result.data
          : [];

      setProducts(productList);
    } catch (err: any) {
      console.error("Inventory fetch failed:", err);

      const message = err.response?.data?.message;

      setError(
        Array.isArray(message)
          ? message.join(", ")
          : message || err.message || "Failed to load inventory."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Statistics
  const totalProducts = products.length;

  const totalUnits = products.reduce(
    (sum, product) => sum + Number(product.stockQuantity || 0),
    0
  );

  const lowStockCount = products.filter(
    (product) =>
      getStockStatus(Number(product.stockQuantity)) === "Low Stock"
  ).length;

  const outOfStockCount = products.filter(
    (product) =>
      getStockStatus(Number(product.stockQuantity)) === "Out of Stock"
  ).length;

  const inStockCount = products.filter(
    (product) =>
      getStockStatus(Number(product.stockQuantity)) === "In Stock"
  ).length;

  // Search and filter
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const category = product.productCategory?.name || "";
      const stock = Number(product.stockQuantity);

      const searchText = search.toLowerCase();

      const matchesSearch =
        product.name.toLowerCase().includes(searchText) ||
        String(product.productId).includes(searchText) ||
        category.toLowerCase().includes(searchText);

      const status = getStockStatus(stock);

      const matchesFilter =
        filter === "All" || status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [products, search, filter]);

  // Open adjustment modal
  const openAdjustmentModal = (product: InventoryProduct) => {
    setSelectedProduct(product);

    setAdjustment({
      quantity: 1,
      action: "add",
      reason: "New stock received",
    });

    setError("");
    setSuccess("");
  };

  // Close adjustment modal
  const closeAdjustmentModal = () => {
    if (saving) return;

    setSelectedProduct(null);
    setError("");
  };

  // Update product stock using existing Products API
  const handleAdjustment = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (!selectedProduct) return;

    setError("");
    setSuccess("");

    const quantity = Number(adjustment.quantity);

    if (!Number.isInteger(quantity) || quantity <= 0) {
      setError("Quantity must be a positive whole number.");
      return;
    }

    if (!adjustment.reason.trim()) {
      setError("Please provide an adjustment reason.");
      return;
    }

    const previousStock = Number(selectedProduct.stockQuantity);

    const newStock =
      adjustment.action === "add"
        ? previousStock + quantity
        : previousStock - quantity;

    if (newStock < 0) {
      setError(
        "Insufficient stock. You cannot remove more than available."
      );
      return;
    }

    try {
      setSaving(true);

      const headers = getHeaders();

      // Update the actual product stock in the backend
      await api.patch(
        `/products/${selectedProduct.productId}`,
        {
          stockQuantity: newStock,
        },
        { headers }
      );

      // Update local product data after successful API request
      const updatedProduct = {
        ...selectedProduct,
        stockQuantity: newStock,
      };

      setProducts((previous) =>
        previous.map((product) =>
          product.productId === selectedProduct.productId
            ? updatedProduct
            : product
        )
      );

      // Record history in current frontend session
      const newHistory: StockHistory = {
        id: Date.now(),
        productName: selectedProduct.name,
        previousStock,
        newStock,
        change: newStock - previousStock,
        reason: adjustment.reason,
        date: new Date().toLocaleString(),
      };

      setHistory((previous) => [newHistory, ...previous]);

      setSelectedProduct(null);
      setSuccess("Stock updated successfully.");
    } catch (err: any) {
      console.error("Stock adjustment failed:", err);
      console.log("Backend response:", err.response?.data);

      const message = err.response?.data?.message;

      setError(
        Array.isArray(message)
          ? message.join(", ")
          : message || err.message || "Failed to update stock."
      );
    } finally {
      setSaving(false);
    }
  };

  const statusStyles: Record<StockStatus, string> = {
    "In Stock": "bg-green-100 text-green-700",
    "Low Stock": "bg-yellow-100 text-yellow-700",
    "Out of Stock": "bg-red-100 text-red-700",
  };

  const statusIcon = (status: StockStatus) => {
    if (status === "In Stock") {
      return <CheckCircle className="h-4 w-4" />;
    }

    if (status === "Low Stock") {
      return <AlertTriangle className="h-4 w-4" />;
    }

    return <XCircle className="h-4 w-4" />;
  };

  return (
    <div className="min-h-full bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">

        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-indigo-100 p-3">
              <Package className="h-7 w-7 text-indigo-600" />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Inventory Management
              </h1>

              <p className="mt-1 text-sm text-gray-500">
                Monitor product stock and manage inventory.
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              setSearch("");
              setFilter("All");
              fetchProducts();
            }}
            className="flex items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            <RefreshCw className="h-4 w-4" />
            Refresh Inventory
          </button>
        </div>

        {/* Success message */}
        {success && (
          <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
            {success}
          </div>
        )}

        {/* Error message */}
        {error && !selectedProduct && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
            {error}
          </div>
        )}

        {/* Statistics */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Products</p>
                <h2 className="mt-2 text-3xl font-bold text-gray-900">
                  {totalProducts}
                </h2>
              </div>
              <Boxes className="h-8 w-8 text-indigo-500" />
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Stock Units</p>
                <h2 className="mt-2 text-3xl font-bold text-gray-900">
                  {totalUnits}
                </h2>
              </div>
              <Package className="h-8 w-8 text-blue-500" />
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Low Stock</p>
                <h2 className="mt-2 text-3xl font-bold text-yellow-600">
                  {lowStockCount}
                </h2>
              </div>
              <AlertTriangle className="h-8 w-8 text-yellow-500" />
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Out of Stock</p>
                <h2 className="mt-2 text-3xl font-bold text-red-600">
                  {outOfStockCount}
                </h2>
              </div>
              <XCircle className="h-8 w-8 text-red-500" />
            </div>
          </div>
        </div>

        {/* Inventory Alerts */}
        {(lowStockCount > 0 || outOfStockCount > 0) && (
          <div className="rounded-xl border border-yellow-200 bg-yellow-50 p-5">
            <div className="flex items-start gap-3">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-yellow-600" />

              <div>
                <h3 className="font-semibold text-yellow-800">
                  Inventory Attention Required
                </h3>

                <p className="mt-1 text-sm text-yellow-700">
                  {lowStockCount} product(s) have low stock and{" "}
                  {outOfStockCount} product(s) are out of stock.
                  Consider restocking these products.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Search and Filter */}
        <div className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm md:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search product, category or product ID..."
              className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-4 text-sm outline-none focus:border-indigo-500"
            />
          </div>

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500"
          >
            <option value="All">All Stock Status</option>
            <option value="In Stock">In Stock</option>
            <option value="Low Stock">Low Stock</option>
            <option value="Out of Stock">Out of Stock</option>
          </select>
        </div>

        {/* Inventory Table */}
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-100 p-5">
            <h2 className="font-semibold text-gray-900">
              Product Inventory
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              {loading
                ? "Loading inventory..."
                : `${filteredProducts.length} product(s) found`}
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left text-sm">
              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  <th className="px-5 py-4 font-semibold">Product</th>
                  <th className="px-5 py-4 font-semibold">Product ID</th>
                  <th className="px-5 py-4 font-semibold">Category</th>
                  <th className="px-5 py-4 font-semibold">Stock</th>
                  <th className="px-5 py-4 font-semibold">Minimum Stock</th>
                  <th className="px-5 py-4 font-semibold">Status</th>
                  <th className="px-5 py-4 text-right font-semibold">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {loading ? (
                  <tr>
                    <td colSpan={7} className="px-5 py-12 text-center text-gray-500">
                      Loading inventory...
                    </td>
                  </tr>
                ) : filteredProducts.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-5 py-12 text-center text-gray-500">
                      No inventory products found.
                    </td>
                  </tr>
                ) : (
                  filteredProducts.map((product) => {
                    const stock = Number(product.stockQuantity || 0);
                    const status = getStockStatus(stock);

                    return (
                      <tr
                        key={product.productId}
                        className="hover:bg-gray-50"
                      >
                        <td className="whitespace-nowrap px-5 py-4 font-medium text-gray-900">
                          {product.name}
                        </td>

                        <td className="whitespace-nowrap px-5 py-4 text-gray-500">
                          #{product.productId}
                        </td>

                        <td className="whitespace-nowrap px-5 py-4 text-gray-600">
                          {product.productCategory?.name || "Uncategorized"}
                        </td>

                        <td className="px-5 py-4">
                          <span className="font-semibold text-gray-900">
                            {stock}
                          </span>
                          <span className="ml-1 text-xs text-gray-400">
                            units
                          </span>
                        </td>

                        <td className="px-5 py-4 text-gray-600">
                          {LOW_STOCK_THRESHOLD}
                        </td>

                        <td className="px-5 py-4">
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium ${statusStyles[status]}`}
                          >
                            {statusIcon(status)}
                            {status}
                          </span>
                        </td>

                        <td className="px-5 py-4 text-right">
                          <button
                            onClick={() => openAdjustmentModal(product)}
                            className="inline-flex items-center gap-2 rounded-lg bg-indigo-50 px-3 py-2 text-xs font-semibold text-indigo-600 hover:bg-indigo-100"
                          >
                            <RefreshCw className="h-3.5 w-3.5" />
                            Adjust Stock
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          <div className="border-t border-gray-100 px-5 py-3 text-xs text-gray-500">
            In stock: {inStockCount} | Low stock: {lowStockCount} |
            Out of stock: {outOfStockCount}
          </div>
        </div>

        {/* Stock Adjustment History */}
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="flex items-center gap-3 border-b border-gray-100 p-5">
            <History className="h-5 w-5 text-indigo-600" />

            <div>
              <h2 className="font-semibold text-gray-900">
                Stock Adjustment History
              </h2>

              <p className="text-sm text-gray-500">
                Recent adjustments made during this browser session.
              </p>
            </div>
          </div>

          {history.length === 0 ? (
            <div className="px-5 py-10 text-center text-sm text-gray-500">
              No stock adjustments have been made yet.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-gray-50 text-gray-600">
                  <tr>
                    <th className="px-5 py-3 font-semibold">Product</th>
                    <th className="px-5 py-3 font-semibold">Previous</th>
                    <th className="px-5 py-3 font-semibold">Change</th>
                    <th className="px-5 py-3 font-semibold">New Stock</th>
                    <th className="px-5 py-3 font-semibold">Reason</th>
                    <th className="px-5 py-3 font-semibold">Date</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {history.map((item) => (
                    <tr key={item.id}>
                      <td className="whitespace-nowrap px-5 py-4 font-medium text-gray-900">
                        {item.productName}
                      </td>

                      <td className="px-5 py-4 text-gray-600">
                        {item.previousStock}
                      </td>

                      <td
                        className={`px-5 py-4 font-semibold ${
                          item.change >= 0
                            ? "text-green-600"
                            : "text-red-600"
                        }`}
                      >
                        {item.change > 0 ? "+" : ""}
                        {item.change}
                      </td>

                      <td className="px-5 py-4 font-semibold text-gray-900">
                        {item.newStock}
                      </td>

                      <td className="px-5 py-4 text-gray-600">
                        {item.reason}
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 text-gray-500">
                        {item.date}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Stock Adjustment Modal */}
        {selectedProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">
                    Adjust Stock
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    {selectedProduct.name}
                  </p>
                </div>

                <button
                  onClick={closeAdjustmentModal}
                  disabled={saving}
                  className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 disabled:opacity-50"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mb-5 rounded-lg bg-gray-50 p-4">
                <p className="text-sm text-gray-500">
                  Current stock
                </p>

                <p className="mt-1 text-2xl font-bold text-gray-900">
                  {selectedProduct.stockQuantity} units
                </p>
              </div>

              <form onSubmit={handleAdjustment} className="space-y-5">
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Adjustment Type
                  </label>

                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        setAdjustment((previous) => ({
                          ...previous,
                          action: "add",
                        }))
                      }
                      className={`flex items-center justify-center gap-2 rounded-lg border p-3 text-sm font-medium ${
                        adjustment.action === "add"
                          ? "border-green-500 bg-green-50 text-green-700"
                          : "border-gray-300 text-gray-600"
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                      Add Stock
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setAdjustment((previous) => ({
                          ...previous,
                          action: "remove",
                        }))
                      }
                      className={`flex items-center justify-center gap-2 rounded-lg border p-3 text-sm font-medium ${
                        adjustment.action === "remove"
                          ? "border-red-500 bg-red-50 text-red-700"
                          : "border-gray-300 text-gray-600"
                      }`}
                    >
                      <Minus className="h-4 w-4" />
                      Remove Stock
                    </button>
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Quantity
                  </label>

                  <input
                    type="number"
                    min="1"
                    step="1"
                    value={adjustment.quantity}
                    onChange={(e) =>
                      setAdjustment((previous) => ({
                        ...previous,
                        quantity: Number(e.target.value),
                      }))
                    }
                    required
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Reason
                  </label>

                  <select
                    value={adjustment.reason}
                    onChange={(e) =>
                      setAdjustment((previous) => ({
                        ...previous,
                        reason: e.target.value,
                      }))
                    }
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500"
                  >
                    <option value="New stock received">
                      New stock received
                    </option>
                    <option value="Damaged products">
                      Damaged products
                    </option>
                    <option value="Manual correction">
                      Manual correction
                    </option>
                    <option value="Returned products">
                      Returned products
                    </option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                {error && (
                  <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                    {error}
                  </p>
                )}

                <div className="flex justify-end gap-3 border-t border-gray-100 pt-5">
                  <button
                    type="button"
                    onClick={closeAdjustmentModal}
                    disabled={saving}
                    className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={saving}
                    className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {saving ? "Updating..." : "Confirm Adjustment"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
