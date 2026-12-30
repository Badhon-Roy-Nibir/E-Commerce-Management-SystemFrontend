
"use client";

import { useMemo, useState } from "react";
import {
  Ticket,
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  Percent,
  CalendarDays,
  ToggleLeft,
  ToggleRight,
  Tag,
} from "lucide-react";

type DiscountType = "Percentage" | "Fixed";

interface Coupon {
  id: number;
  code: string;
  description: string;
  discountType: DiscountType;
  discountValue: number;
  minimumOrder: number;
  maximumDiscount: number;
  usageLimit: number;
  usedCount: number;
  expiryDate: string;
  isActive: boolean;
}

const initialCoupons: Coupon[] = [
  {
    id: 1,
    code: "WELCOME10",
    description: "Welcome discount for new customers",
    discountType: "Percentage",
    discountValue: 10,
    minimumOrder: 1000,
    maximumDiscount: 500,
    usageLimit: 100,
    usedCount: 45,
    expiryDate: "2027-03-31",
    isActive: true,
  },
  {
    id: 2,
    code: "SAVE500",
    description: "Fixed discount on selected purchases",
    discountType: "Fixed",
    discountValue: 500,
    minimumOrder: 3000,
    maximumDiscount: 0,
    usageLimit: 50,
    usedCount: 20,
    expiryDate: "2027-02-28",
    isActive: true,
  },
  {
    id: 3,
    code: "FESTIVE20",
    description: "Special festive shopping discount",
    discountType: "Percentage",
    discountValue: 20,
    minimumOrder: 2000,
    maximumDiscount: 1000,
    usageLimit: 200,
    usedCount: 150,
    expiryDate: "2027-01-31",
    isActive: true,
  },
  {
    id: 4,
    code: "OLDDEAL",
    description: "Previous seasonal promotion",
    discountType: "Fixed",
    discountValue: 200,
    minimumOrder: 1000,
    maximumDiscount: 0,
    usageLimit: 100,
    usedCount: 100,
    expiryDate: "2026-10-31",
    isActive: false,
  },
];

const emptyCoupon: Omit<Coupon, "id"> = {
  code: "",
  description: "",
  discountType: "Percentage",
  discountValue: 10,
  minimumOrder: 0,
  maximumDiscount: 0,
  usageLimit: 100,
  usedCount: 0,
  expiryDate: "",
  isActive: true,
};

const formatCurrency = (value: number) =>
  `৳${value.toLocaleString("en-BD")}`;

export default function AdminCouponsPage() {
  const [coupons, setCoupons] = useState<Coupon[]>(initialCoupons);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const [formData, setFormData] =
    useState<Omit<Coupon, "id">>(emptyCoupon);

  const [error, setError] = useState("");

  const today = new Date().toISOString().split("T")[0];

  const filteredCoupons = useMemo(() => {
    return coupons.filter((coupon) => {
      const matchesSearch =
        coupon.code.toLowerCase().includes(search.toLowerCase()) ||
        coupon.description.toLowerCase().includes(search.toLowerCase());

      const matchesFilter =
        filter === "All" ||
        (filter === "Active" && coupon.isActive) ||
        (filter === "Inactive" && !coupon.isActive);

      return matchesSearch && matchesFilter;
    });
  }, [coupons, search, filter]);

  const activeCount = coupons.filter(
    (coupon) => coupon.isActive
  ).length;

  const totalUsage = coupons.reduce(
    (sum, coupon) => sum + coupon.usedCount,
    0
  );

  const openAddModal = () => {
    setEditingId(null);
    setFormData(emptyCoupon);
    setError("");
    setIsModalOpen(true);
  };

  const openEditModal = (coupon: Coupon) => {
    setEditingId(coupon.id);

    const { id, ...rest } = coupon;

    setFormData(rest);
    setError("");
    setIsModalOpen(true);
  };

  const handleChange = (
    field: keyof Omit<Coupon, "id">,
    value: string | number | boolean
  ) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    const code = formData.code.trim().toUpperCase();

    if (!code || !formData.description.trim()) {
      setError("Please enter the coupon code and description.");
      return;
    }

    if (
      !/^[A-Z0-9_-]{3,30}$/.test(code)
    ) {
      setError(
        "Coupon code must be 3–30 characters using letters, numbers, hyphens or underscores."
      );
      return;
    }

    const duplicate = coupons.some(
      (coupon) =>
        coupon.code.toLowerCase() === code.toLowerCase() &&
        coupon.id !== editingId
    );

    if (duplicate) {
      setError("This coupon code already exists.");
      return;
    }

    if (
      !Number.isFinite(formData.discountValue) ||
      formData.discountValue <= 0
    ) {
      setError("Discount value must be greater than zero.");
      return;
    }

    if (
      formData.discountType === "Percentage" &&
      formData.discountValue > 100
    ) {
      setError("Percentage discount cannot exceed 100%.");
      return;
    }

    if (
      formData.minimumOrder < 0 ||
      formData.maximumDiscount < 0 ||
      formData.usageLimit < 1 ||
      formData.usedCount < 0 ||
      formData.usedCount > formData.usageLimit
    ) {
      setError("Please check the minimum order, discount cap and usage limits.");
      return;
    }

    if (!formData.expiryDate || formData.expiryDate < today) {
      setError("Expiry date must be today or a future date.");
      return;
    }

    if (editingId !== null) {
      setCoupons((previous) =>
        previous.map((coupon) =>
          coupon.id === editingId
            ? { ...formData, id: editingId, code }
            : coupon
        )
      );
    } else {
      const newCoupon: Coupon = {
        ...formData,
        code,
        id: Date.now(),
      };

      setCoupons((previous) => [newCoupon, ...previous]);
    }

    setIsModalOpen(false);
  };

  const toggleStatus = (id: number) => {
    setCoupons((previous) =>
      previous.map((coupon) =>
        coupon.id === id
          ? { ...coupon, isActive: !coupon.isActive }
          : coupon
      )
    );
  };

  const deleteCoupon = (id: number) => {
    if (!window.confirm("Are you sure you want to delete this coupon?")) {
      return;
    }

    setCoupons((previous) =>
      previous.filter((coupon) => coupon.id !== id)
    );
  };

  const getDiscountLabel = (coupon: Coupon) => {
    if (coupon.discountType === "Percentage") {
      return `${coupon.discountValue}%`;
    }

    return formatCurrency(coupon.discountValue);
  };

  return (
    <div className="min-h-full bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">

        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-indigo-100 p-3">
              <Ticket className="h-7 w-7 text-indigo-600" />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Coupons & Discounts
              </h1>
              <p className="mt-1 text-sm text-gray-500">
                Create and manage promotional offers.
              </p>
            </div>
          </div>

          <button
            onClick={openAddModal}
            className="flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-3 text-sm font-medium text-white hover:bg-indigo-700"
          >
            <Plus className="h-4 w-4" />
            Create Coupon
          </button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Total Coupons</p>
            <h2 className="mt-2 text-3xl font-bold text-gray-900">
              {coupons.length}
            </h2>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Active Coupons</p>
            <h2 className="mt-2 text-3xl font-bold text-green-600">
              {activeCount}
            </h2>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Total Redemptions</p>
            <h2 className="mt-2 text-3xl font-bold text-indigo-600">
              {totalUsage.toLocaleString()}
            </h2>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search coupon code or description..."
              className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-4 text-sm outline-none focus:border-indigo-500"
            />
          </div>

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500"
          >
            <option value="All">All Coupons</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>

        {/* Coupons Table */}
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-100 p-5">
            <h2 className="font-semibold text-gray-900">
              Coupon List
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              {filteredCoupons.length} coupon(s) found
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  <th className="px-5 py-4 font-semibold">Coupon</th>
                  <th className="px-5 py-4 font-semibold">Discount</th>
                  <th className="px-5 py-4 font-semibold">Minimum Order</th>
                  <th className="px-5 py-4 font-semibold">Usage</th>
                  <th className="px-5 py-4 font-semibold">Expiry Date</th>
                  <th className="px-5 py-4 font-semibold">Status</th>
                  <th className="px-5 py-4 text-right font-semibold">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredCoupons.length === 0 ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-5 py-12 text-center text-gray-500"
                    >
                      No coupons found.
                    </td>
                  </tr>
                ) : (
                  filteredCoupons.map((coupon) => (
                    <tr key={coupon.id} className="hover:bg-gray-50">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <Tag className="h-4 w-4 text-indigo-500" />
                          <span className="font-bold text-gray-900">
                            {coupon.code}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-gray-500">
                          {coupon.description}
                        </p>
                      </td>

                      <td className="whitespace-nowrap px-5 py-4">
                        <span className="font-semibold text-indigo-600">
                          {getDiscountLabel(coupon)}
                        </span>
                        <p className="text-xs text-gray-500">
                          {coupon.discountType}
                        </p>
                        {coupon.discountType === "Percentage" &&
                          coupon.maximumDiscount > 0 && (
                            <p className="text-xs text-gray-500">
                              Max {formatCurrency(coupon.maximumDiscount)}
                            </p>
                          )}
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 text-gray-700">
                        {formatCurrency(coupon.minimumOrder)}
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 text-gray-700">
                        {coupon.usedCount} / {coupon.usageLimit}
                        <div className="mt-2 h-1.5 w-24 overflow-hidden rounded-full bg-gray-100">
                          <div
                            className="h-full rounded-full bg-indigo-500"
                            style={{
                              width: `${Math.min(
                                100,
                                (coupon.usedCount / coupon.usageLimit) * 100
                              )}%`,
                            }}
                          />
                        </div>
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 text-gray-600">
                        {coupon.expiryDate}
                      </td>

                      <td className="px-5 py-4">
                        <button
                          onClick={() => toggleStatus(coupon.id)}
                          className={`flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium ${
                            coupon.isActive
                              ? "bg-green-100 text-green-700"
                              : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {coupon.isActive ? (
                            <ToggleRight className="h-4 w-4" />
                          ) : (
                            <ToggleLeft className="h-4 w-4" />
                          )}
                          {coupon.isActive ? "Active" : "Inactive"}
                        </button>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => openEditModal(coupon)}
                            title="Edit coupon"
                            className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                          >
                            <Pencil className="h-4 w-4" />
                          </button>

                          <button
                            onClick={() => deleteCoupon(coupon.id)}
                            title="Delete coupon"
                            className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Add/Edit Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white p-6 shadow-xl">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">
                    {editingId !== null ? "Edit Coupon" : "Create Coupon"}
                  </h2>
                  <p className="mt-1 text-sm text-gray-500">
                    Configure your promotional offer.
                  </p>
                </div>

                <button
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      Coupon Code *
                    </label>
                    <input
                      type="text"
                      value={formData.code}
                      onChange={(e) =>
                        handleChange(
                          "code",
                          e.target.value.toUpperCase()
                        )
                      }
                      placeholder="e.g. SUMMER20"
                      required
                      className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      Discount Type *
                    </label>
                    <select
                      value={formData.discountType}
                      onChange={(e) =>
                        handleChange(
                          "discountType",
                          e.target.value as DiscountType
                        )
                      }
                      className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500"
                    >
                      <option value="Percentage">Percentage (%)</option>
                      <option value="Fixed">Fixed Amount (৳)</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      Discount Value *
                    </label>
                    <div className="relative">
                      <Percent className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />
                      <input
                        type="number"
                        min="0.01"
                        step="0.01"
                        value={formData.discountValue}
                        onChange={(e) =>
                          handleChange(
                            "discountValue",
                            Number(e.target.value)
                          )
                        }
                        required
                        className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-4 text-sm outline-none focus:border-indigo-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      Minimum Order Amount (৳)
                    </label>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={formData.minimumOrder}
                      onChange={(e) =>
                        handleChange(
                          "minimumOrder",
                          Number(e.target.value)
                        )
                      }
                      className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-indigo-500"
                    />
                  </div>

                  {formData.discountType === "Percentage" && (
                    <div>
                      <label className="mb-2 block text-sm font-medium text-gray-700">
                        Maximum Discount (৳)
                      </label>
                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        value={formData.maximumDiscount}
                        onChange={(e) =>
                          handleChange(
                            "maximumDiscount",
                            Number(e.target.value)
                          )
                        }
                        className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-indigo-500"
                      />
                    </div>
                  )}

                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      Usage Limit *
                    </label>
                    <input
                      type="number"
                      min="1"
                      step="1"
                      value={formData.usageLimit}
                      onChange={(e) =>
                        handleChange(
                          "usageLimit",
                          Number(e.target.value)
                        )
                      }
                      required
                      className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      Already Used
                    </label>
                    <input
                      type="number"
                      min="0"
                      step="1"
                      value={formData.usedCount}
                      onChange={(e) =>
                        handleChange(
                          "usedCount",
                          Number(e.target.value)
                        )
                      }
                      className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      Expiry Date *
                    </label>
                    <div className="relative">
                      <CalendarDays className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />
                      <input
                        type="date"
                        min={today}
                        value={formData.expiryDate}
                        onChange={(e) =>
                          handleChange("expiryDate", e.target.value)
                        }
                        required
                        className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-4 text-sm outline-none focus:border-indigo-500"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Description *
                  </label>
                  <textarea
                    rows={3}
                    value={formData.description}
                    onChange={(e) =>
                      handleChange("description", e.target.value)
                    }
                    placeholder="Describe this promotional offer..."
                    required
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-indigo-500"
                  />
                </div>

                <label className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={formData.isActive}
                    onChange={(e) =>
                      handleChange("isActive", e.target.checked)
                    }
                    className="h-4 w-4 accent-indigo-600"
                  />
                  <span className="text-sm font-medium text-gray-700">
                    Activate coupon immediately
                  </span>
                </label>

                {error && (
                  <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                    {error}
                  </p>
                )}

                <div className="flex justify-end gap-3 border-t border-gray-100 pt-5">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
                  >
                    {editingId !== null ? "Update Coupon" : "Create Coupon"}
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
