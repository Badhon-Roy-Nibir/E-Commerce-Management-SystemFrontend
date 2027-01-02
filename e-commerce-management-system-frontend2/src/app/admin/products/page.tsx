
"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Search, Plus, Pencil,
  Trash2,
  Package,
  X,
  CheckCircle,
  XCircle,
  Filter,
  ImagePlus,
  Loader2,
} from "lucide-react";
import api from "@/lib/axios";

interface Category {
  categoryId: number;
  name: string;
  description: string | null;
  isActive: boolean;
}

interface Product {
  productId: number;
  name: string;
  price: number | string;
  stockQuantity: number;
  imageUrl?: string | null;
  productCategory?: Category | null;
}

interface ProductForm {
  name: string;
  categoryId: string;
  price: string;
  stockQuantity: string;
}

const emptyForm: ProductForm = {
  name: "",
  categoryId: "",
  price: "",
  stockQuantity: "",
};

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

const getToken = () => {
  if (typeof window === "undefined") return null;

  return (
    localStorage.getItem("access_token") ||
    sessionStorage.getItem("access_token")
  );
};

const getImageUrl = (imageUrl?: string | null) => {
  if (!imageUrl) return null;

  if (
    imageUrl.startsWith("http://") ||
    imageUrl.startsWith("https://")
  ) {
    return imageUrl;
  }

  return `${API_URL}${imageUrl.startsWith("/") ? "" : "/"}${imageUrl}`;
};

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] =
    useState<Product | null>(null);

  const [formData, setFormData] = useState<ProductForm>(emptyForm);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const [error, setError] = useState("");
  const [pageError, setPageError] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);

  const fetchData = async () => {
  try {
    setLoading(true);
    setPageError("");

    // Get the JWT token
    const token =
      localStorage.getItem("access_token") ||
      sessionStorage.getItem("access_token");

    if (!token) {
      setPageError("Please log in first. Authentication token not found.");
      return;
    }

    // Attach JWT to both API requests
    const config = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };

    const [productResponse, categoryResponse] = await Promise.all([
      api.get("/products/all-product", config),
      api.get("/product-catagory", config),
    ]);

    // Handle product response
    const productData = productResponse.data;
    const fetchedProducts = Array.isArray(productData)
      ? productData
      : productData.data || [];

    // Handle category response
    const categoryData = categoryResponse.data;
    const fetchedCategories = Array.isArray(categoryData)
      ? categoryData
      : categoryData.data || [];

    setProducts(fetchedProducts);
    setCategories(fetchedCategories.filter((category: Category) => category.isActive));

  } catch (error: any) {
    console.error("Failed to fetch products:", error);

    if (error.response?.status === 401) {
      setPageError("Unauthorized: Your login session is invalid or expired. Please log in again.");
    } else if (error.response?.status === 403) {
      setPageError("Access denied: Your account does not have permission.");
    } else {
      setPageError(
        error.response?.data?.message || "Failed to load products and categories."
      );
    }
  } finally {
    setLoading(false);
  }
};

  useEffect(() => {
    fetchData();
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      const categoryName = product.productCategory?.name || "";

      const matchesCategory =
        categoryFilter === "All" ||
        categoryName === categoryFilter;

      const inStock = product.stockQuantity > 0;

      const matchesStatus =
        statusFilter === "All" ||
        (statusFilter === "In Stock" && inStock) ||
        (statusFilter === "Out of Stock" && !inStock);

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [products, searchTerm, categoryFilter, statusFilter]);

  const totalProducts = products.length;

  const activeProducts = products.filter(
    (product) => product.stockQuantity > 0
  ).length;

  const outOfStockProducts = products.filter(
    (product) => product.stockQuantity === 0
  ).length;

  const formatPrice = (price: number | string) =>
    `৳${Number(price).toLocaleString("en-BD")}`;

  const openAddModal = () => {
    setEditingProduct(null);
    setFormData({
      ...emptyForm,
      categoryId: categories[0]
        ? String(categories[0].categoryId)
        : "",
    });

    setSelectedImage(null);
    setImagePreview(null);
    setError("");
    setIsModalOpen(true);
  };

  const openEditModal = (product: Product) => {
    setEditingProduct(product);

    setFormData({
      name: product.name,
      categoryId: product.productCategory
        ? String(product.productCategory.categoryId)
        : "",
      price: String(product.price),
      stockQuantity: String(product.stockQuantity),
    });

    setSelectedImage(null);
    setImagePreview(getImageUrl(product.imageUrl));
    setError("");
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingProduct(null);
    setFormData(emptyForm);
    setSelectedImage(null);
    setImagePreview(null);
    setError("");
  };

  const handleImageChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image size must not exceed 5 MB.");
      return;
    }

    setSelectedImage(file);
    setImagePreview(URL.createObjectURL(file));
    setError("");
  };

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();
    setError("");

    const price = Number(formData.price);
    const stockQuantity = Number(formData.stockQuantity);
    const categoryId = Number(formData.categoryId);

    if (!formData.name.trim()) {
      setError("Product name is required.");
      return;
    }

    if (
      !formData.price ||
      !Number.isFinite(price) ||
      price <= 0
    ) {
      setError("Enter a valid price greater than zero.");
      return;
    }

    if (
      formData.stockQuantity === "" ||
      !Number.isInteger(stockQuantity) ||
      stockQuantity < 0
    ) {
      setError("Stock quantity must be a non-negative whole number.");
      return;
    }

    if (!categoryId || !Number.isInteger(categoryId)) {
      setError("Please select a product category.");
      return;
    }

    try {
      setSaving(true);

      const token = getToken();

      if (!token) {
        setError("Authentication required. Please log in again.");
        return;
      }

      const headers = {
        Authorization: `Bearer ${token}`,
      };

      if (editingProduct) {
        // Update product information.
        // Current backend PATCH endpoint does not support image uploads.
        const updateData = {
          name: formData.name.trim(),
          price,
          stockQuantity,
          categoryId,
        };

        await api.patch(
          `/products/${editingProduct.productId}`,
          updateData,
          { headers }
        );
      } else {
        const formDataToSend = new FormData();

        formDataToSend.append("name", formData.name.trim());
        formDataToSend.append("price", String(price));
        formDataToSend.append(
          "stockQuantity", String(stockQuantity)
        );
        formDataToSend.append("categoryId", String(categoryId));
        if (selectedImage) {
          formDataToSend.append("image", selectedImage);
        }

        await api.post(
          "/products/create-product",
          formDataToSend,
          { headers }
        );
      }

      closeModal();
      await fetchData();
    } catch (err: any) {
      console.error("Product save failed:", err);

      const message = err.response?.data?.message;

      setError(
        Array.isArray(message)
          ? message.join(", ")
          : message || "Failed to save product. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (productId: number) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmed) return;

    try {
      setDeletingId(productId);

      const token = getToken();

      if (!token) {
        alert("Authentication required. Please log in again.");
        return;
      }

      await api.delete(`/products/${productId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      await fetchData();
    } catch (err: any) {
      console.error("Product deletion failed:", err);

      alert(
        err.response?.data?.message ||
          "Failed to delete product."
      );
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-7">

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm text-gray-500">
              <Package size={16} />
              <span>Admin</span>
              <span>/</span>
              <span>Products</span>
            </div>

            <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
              Product Management
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Manage your store products, prices and inventory.
            </p>
          </div>

          <button
            onClick={openAddModal}
            disabled={categories.length === 0}
            className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Plus size={18} />
            Add New Product
          </button>
        </div>

        {pageError && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {pageError}
            <button
              onClick={fetchData}
              className="ml-3 font-semibold underline"
            >
              Retry
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">
                  Total Products
                </p>
                <h2 className="mt-2 text-2xl font-bold text-gray-900">
                  {totalProducts}
                </h2>
              </div>
              <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
                <Package size={24} />
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">
                  In Stock
                </p>
                <h2 className="mt-2 text-2xl font-bold text-gray-900">
                  {activeProducts}
                </h2>
              </div>
              <div className="rounded-lg bg-green-50 p-3 text-green-600">
                <CheckCircle size={24} />
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">
                  Out of Stock
                </p>
                <h2 className="mt-2 text-2xl font-bold text-gray-900">
                  {outOfStockProducts}
                </h2>
              </div>
              <div className="rounded-lg bg-red-50 p-3 text-red-600">
                <XCircle size={24} />
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search products..."
                className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div className="relative">
              <Filter
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="w-full appearance-none rounded-lg border border-gray-300 bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-500"
              >
                <option value="All">All Categories</option>

                {categories.map((category) => (
                  <option
                    key={category.categoryId}
                    value={category.name}
                  >
                    {category.name}
                  </option>
                ))}
              </select>
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
            >
              <option value="All">All Stock Statuses</option>
              <option value="In Stock">In Stock</option>
              <option value="Out of Stock">Out of Stock</option>
            </select>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="flex flex-col gap-2 border-b border-gray-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="font-semibold text-gray-900">
              All Products
            </h2>

            <p className="text-sm text-gray-500">
              Showing {filteredProducts.length} of {totalProducts} products
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-5 py-4 font-semibold">Product</th>
                  <th className="px-5 py-4 font-semibold">Category</th>
                  <th className="px-5 py-4 font-semibold">Price</th>
                  <th className="px-5 py-4 font-semibold">Stock</th>
                  <th className="px-5 py-4 font-semibold">Status</th>
                  <th className="px-5 py-4 text-right font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {loading ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-5 py-12 text-center text-gray-500"
                    >
                      <Loader2 className="mx-auto mb-2 animate-spin" />
                      Loading products...
                    </td>
                  </tr>
                ) : (
                  <>
                    {filteredProducts.map((product) => {
                      const imageUrl = getImageUrl(product.imageUrl);
                      const inStock = product.stockQuantity > 0;

                      return (
                        <tr
                          key={product.productId}
                          className="transition hover:bg-gray-50"
                        >
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-3">
                              <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-blue-50 text-blue-600">
                                {imageUrl ? (
                                  <img
                                    src={imageUrl}
                                    alt={product.name}
                                    className="h-full w-full object-cover"
                                  />
                                ) : (
                                  <Package size={20} />
                                )}
                              </div>

                              <div>
                                <p className="font-semibold text-gray-900">
                                  {product.name}
                                </p>
                                <p className="text-xs text-gray-500">
                                  ID: #{product.productId}
                                </p>
                              </div>
                            </div>
                          </td>

                          <td className="px-5 py-4 text-gray-600">
                            {product.productCategory?.name || "N/A"}
                          </td>

                          <td className="px-5 py-4 font-semibold text-gray-900">
                            {formatPrice(product.price)}
                          </td>

                          <td className="px-5 py-4">
                            <span
                              className={`font-medium ${
                                product.stockQuantity === 0
                                  ? "text-red-600"
                                  : product.stockQuantity <= 10
                                    ? "text-orange-600"
                                    : "text-gray-700"
                              }`}
                            >
                              {product.stockQuantity}
                            </span>
                            <span className="ml-1 text-xs text-gray-400">
                              units
                            </span>
                          </td>

                          <td className="px-5 py-4">
                            <span
                              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                inStock
                                  ? "bg-green-100 text-green-700"
                                  : "bg-red-100 text-red-700"
                              }`}
                            >
                              {inStock ? "In Stock" : "Out of Stock"}
                            </span>
                          </td>

                          <td className="px-5 py-4">
                            <div className="flex justify-end gap-2">
                              <button
                                onClick={() => openEditModal(product)}
                                title="Edit product"
                                className="rounded-lg border border-gray-200 p-2 text-blue-600 transition hover:bg-blue-50"
                              >
                                <Pencil size={16} />
                              </button>

                              <button
                                onClick={() =>
                                  handleDelete(product.productId)
                                }
                                disabled={deletingId === product.productId}
                                title="Delete product"
                                className="rounded-lg border border-gray-200 p-2 text-red-600 transition hover:bg-red-50 disabled:opacity-50"
                              >
                                {deletingId === product.productId ? (
                                  <Loader2
                                    size={16}
                                    className="animate-spin"
                                  />
                                ) : (
                                  <Trash2 size={16} />
                                )}
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}

                    {filteredProducts.length === 0 && (
                      <tr>
                        <td
                          colSpan={6}
                          className="px-5 py-12 text-center text-gray-500"
                        >
                          No products found.
                        </td>
                      </tr>
                    )}
                  </>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
            <div className="my-8 w-full max-w-lg rounded-xl bg-white shadow-xl">
              <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
                <div>
                  <h2 className="text-lg font-bold text-gray-900">
                    {editingProduct
                      ? "Edit Product"
                      : "Add New Product"}
                  </h2>

                  <p className="mt-1 text-xs text-gray-500">
                    Enter the product information below.
                  </p>
                </div>

                <button
                  onClick={closeModal}
                  className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                  aria-label="Close modal"
                >
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5 p-6">

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Product Name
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
                    placeholder="Enter product name"
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Category
                  </label>

                  <select
                    value={formData.categoryId}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        categoryId: e.target.value,
                      })
                    }
                    required
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
                  >
                    <option value="">Select a category</option>

                    {categories.map((category) => (
                      <option
                        key={category.categoryId}
                        value={category.categoryId}
                      >
                        {category.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      Price (৳)
                    </label>

                    <input
                      type="number"
                      min="0.01"
                      step="0.01"
                      value={formData.price}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          price: e.target.value,
                        })
                      }
                      placeholder="2500"
                      required
                      className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      Stock Quantity
                    </label>

                    <input
                      type="number"
                      min="0"
                      step="1"
                      value={formData.stockQuantity}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          stockQuantity: e.target.value,
                        })
                      }
                      placeholder="50"
                      required
                      className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Product Image
                  </label>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                  />

                  <div className="flex items-center gap-4">
                    <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-gray-200 bg-gray-50">
                      {imagePreview ? (
                        <img
                          src={imagePreview}
                          alt="Product preview"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <ImagePlus
                          size={28}
                          className="text-gray-400"
                        />
                      )}
                    </div>

                    <div>
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                      >
                        Choose Image
                      </button>

                      <p className="mt-2 text-xs text-gray-500">
                        JPG, PNG or WebP. Maximum size 5 MB.
                      </p>

                      {editingProduct && (
                        <p className="mt-1 text-xs text-orange-600">
                          Image replacement is not enabled on the current backend update endpoint.
                        </p>
                      )}
                    </div>
                  </div>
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
                    disabled={saving || categories.length === 0}
                    className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {saving && (
                      <Loader2 size={16} className="animate-spin" />
                    )}

                    {saving
                      ? "Saving..."
                      : editingProduct
                        ? "Save Changes"
                        : "Add Product"}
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
