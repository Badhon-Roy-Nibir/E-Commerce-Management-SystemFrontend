
"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Search,
  Plus,
  Pencil,
  Trash2,
  FolderOpen,
  X,
  Tag,
  Layers,
} from "lucide-react";
import api from "@/lib/axios";

type Category = {
  categoryId: number;
  name: string;
  description: string;
  isActive?: boolean;
};

const emptyForm = {
  name: "",
  description: "",
};

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [searchTerm, setSearchTerm] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] =
    useState<Category | null>(null);

  const [formData, setFormData] = useState(emptyForm);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  // Get JWT token
  const getToken = () => {
    if (typeof window === "undefined") return null;

    return (
      localStorage.getItem("access_token") ||
      sessionStorage.getItem("access_token")
    );
  };

  // Authorization header
  const getHeaders = () => {
    const token = getToken();

    if (!token) {
      throw new Error("Please log in first.");
    }

    return {
      Authorization: `Bearer ${token}`,
    };
  };

  // Fetch categories from backend
  const fetchCategories = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/product-catagory", {
        headers: getHeaders(),
      });

      const result = response.data;

      const categoryList = Array.isArray(result)
        ? result
        : Array.isArray(result?.data)
          ? result.data
          : [];

      setCategories(categoryList);
    } catch (err: any) {
      console.error("Category fetch failed:", err);

      const message = err.response?.data?.message;

      setError(
        Array.isArray(message)
          ? message.join(", ")
          : message || err.message || "Failed to load categories."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // Search categories
  const filteredCategories = useMemo(() => {
    const search = searchTerm.toLowerCase();

    return categories.filter(
      (category) =>
        category.name.toLowerCase().includes(search) ||
        (category.description || "").toLowerCase().includes(search) ||
        String(category.categoryId).includes(search)
    );
  }, [categories, searchTerm]);

  // Open add modal
  const openAddModal = () => {
    setEditingCategory(null);
    setFormData(emptyForm);
    setError("");
    setIsModalOpen(true);
  };

  // Open edit modal
  const openEditModal = (category: Category) => {
    setEditingCategory(category);

    setFormData({
      name: category.name,
      description: category.description || "",
    });

    setError("");
    setIsModalOpen(true);
  };

  // Close modal
  const closeModal = () => {
    if (saving) return;

    setIsModalOpen(false);
    setEditingCategory(null);
    setFormData(emptyForm);
    setError("");
  };

  // Add or update category
  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    const name = formData.name.trim();
    const description = formData.description.trim();

    if (!name) {
      setError("Category name is required.");
      return;
    }

    const duplicateCategory = categories.some(
      (category) =>
        category.name.toLowerCase() === name.toLowerCase() &&
        category.categoryId !== editingCategory?.categoryId
    );

    if (duplicateCategory) {
      setError("A category with this name already exists.");
      return;
    }

    const categoryData = {
      name,
      description,
    };

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const headers = getHeaders();

      if (editingCategory) {
        // PATCH: Update existing category
        await api.patch(
          `/product-catagory/updateCatagory/${editingCategory.categoryId}`,
          categoryData,
          { headers }
        );

        setSuccess("Category updated successfully.");
      } else {
        // POST: Create new category
        await api.post(
          "/product-catagory/create-catagory",
          categoryData,
          { headers }
        );

        setSuccess("Category created successfully.");
      }

      setIsModalOpen(false);
      setEditingCategory(null);
      setFormData(emptyForm);

      await fetchCategories();
    } catch (err: any) {
      console.error("Category save failed:", err);
      console.log("Backend response:", err.response?.data);

      const message = err.response?.data?.message;

      setError(
        Array.isArray(message)
          ? message.join(", ")
          : message || err.message || "Failed to save category."
      );
    } finally {
      setSaving(false);
    }
  };

  // Soft delete category
  const handleDelete = async (categoryId: number) => {
    const category = categories.find(
      (item) => item.categoryId === categoryId
    );

    if (!category) return;

    const confirmed = window.confirm(
      `Are you sure you want to delete "${category.name}"?`
    );

    if (!confirmed) return;

    try {
      setDeletingId(categoryId);
      setError("");
      setSuccess("");

      await api.delete(
        `/product-catagory/deleteCatagory/soft/${categoryId}`,
        {
          headers: getHeaders(),
        }
      );

      setSuccess("Category deleted successfully.");

      await fetchCategories();
    } catch (err: any) {
      console.error("Category deletion failed:", err);

      const message = err.response?.data?.message;

      setError(
        Array.isArray(message)
          ? message.join(", ")
          : message || err.message || "Failed to delete category."
      );
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-7">

        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm text-gray-500">
              <FolderOpen size={16} />
              <span>Admin</span>
              <span>/</span>
              <span>Categories</span>
            </div>

            <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
              Category Management
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Organize and manage your store product categories.
            </p>
          </div>

          <button
            onClick={openAddModal}
            className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            <Plus size={18} />
            Add Category
          </button>
        </div>

        {/* Notifications */}
        {success && (
          <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
            {success}
          </div>
        )}

        {error && !isModalOpen && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
            {error}
          </div>
        )}

        {/* Statistics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">
                  Total Categories
                </p>

                <h2 className="mt-2 text-2xl font-bold text-gray-900">
                  {categories.length}
                </h2>
              </div>

              <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
                <Layers size={24} />
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">
                  Search Results
                </p>

                <h2 className="mt-2 text-2xl font-bold text-gray-900">
                  {filteredCategories.length}
                </h2>
              </div>

              <div className="rounded-lg bg-purple-50 p-3 text-purple-600">
                <Tag size={24} />
              </div>
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by category name, description or ID..."
              className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>
        </div>

        {/* Categories Table */}
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="flex flex-col gap-2 border-b border-gray-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="font-semibold text-gray-900">
              All Categories
            </h2>

            <p className="text-sm text-gray-500">
              Showing {filteredCategories.length} of {categories.length} categories
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-5 py-4 font-semibold">Category</th>
                  <th className="px-5 py-4 font-semibold">Category ID</th>
                  <th className="px-5 py-4 font-semibold">Description</th>
                  <th className="px-5 py-4 text-right font-semibold">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {loading ? (
                  <tr>
                    <td colSpan={4} className="px-5 py-12 text-center text-gray-500">
                      Loading categories...
                    </td>
                  </tr>
                ) : filteredCategories.length > 0 ? (
                  filteredCategories.map((category) => (
                    <tr
                      key={category.categoryId}
                      className="transition hover:bg-gray-50"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                            <Tag size={19} />
                          </div>

                          <span className="font-semibold text-gray-900">
                            {category.name}
                          </span>
                        </div>
                      </td>

                      <td className="px-5 py-4 text-gray-600">
                        #{category.categoryId}
                      </td>

                      <td className="max-w-md px-5 py-4 text-gray-600">
                        {category.description || "No description provided"}
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => openEditModal(category)}
                            title="Edit category"
                            className="rounded-lg border border-gray-200 p-2 text-blue-600 transition hover:bg-blue-50"
                          >
                            <Pencil size={16} />
                          </button>

                          <button
                            onClick={() => handleDelete(category.categoryId)}
                            disabled={deletingId === category.categoryId}
                            title="Delete category"
                            className="rounded-lg border border-gray-200 p-2 text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            {deletingId === category.categoryId ? (
                              <span className="text-xs">...</span>
                            ) : (
                              <Trash2 size={16} />
                            )}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="px-5 py-12 text-center text-gray-500">
                      No categories found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Add/Edit Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-lg rounded-xl bg-white shadow-xl">
              <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
                <div>
                  <h2 className="text-lg font-bold text-gray-900">
                    {editingCategory ? "Edit Category" : "Add New Category"}
                  </h2>

                  <p className="mt-1 text-xs text-gray-500">
                    Provide the category information below.
                  </p>
                </div>

                <button
                  onClick={closeModal}
                  disabled={saving}
                  className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 disabled:opacity-50"
                  aria-label="Close modal"
                >
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5 p-6">
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Category Name
                  </label>

                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        name: e.target.value,
                      })
                    }
                    placeholder="Enter category name"
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Description
                  </label>

                  <textarea
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        description: e.target.value,
                      })
                    }
                    rows={4}
                    placeholder="Describe this product category..."
                    className="w-full resize-none rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                {error && (
                  <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
                    {error}
                  </p>
                )}

                <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-4 sm:flex-row sm:justify-end">
                  <button
                    type="button"
                    onClick={closeModal}
                    disabled={saving}
                    className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={saving}
                    className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {saving
                      ? "Saving..."
                      : editingCategory
                        ? "Save Changes"
                        : "Add Category"}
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
