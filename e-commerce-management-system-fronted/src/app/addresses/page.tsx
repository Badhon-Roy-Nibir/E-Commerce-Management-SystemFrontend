
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import axios from "axios";

import {
  MapPin,
  Plus,
  Edit,
  Trash2,
  ArrowLeft,
  Phone,
  X,
  Check,
} from "lucide-react";

interface Address {
  addressId: number;
  line1: string;
  city: string;
  country: string;
  phone: string;
  isDefault: boolean;
}

interface AddressForm {
  line1: string;
  city: string;
  country: string;
  phone: string;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function AddressPage() {
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const emptyForm: AddressForm = {
    line1: "",
    city: "",
    country: "",
    phone: "",
  };

  const [formData, setFormData] = useState<AddressForm>(emptyForm);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  // Get JWT token
  const getToken = () => {
    return (
      localStorage.getItem("access_token") ||
      sessionStorage.getItem("access_token")
    );
  };

  // Axios request configuration
  const getConfig = () => {
    const token = getToken();

    return {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
  };

  // Fetch addresses from backend
  const fetchAddresses = async () => {
    try {
      setLoading(true);
      setErrorMsg("");

      const token = getToken();

      if (!token) {
        setErrorMsg("Please login first!");
        return;
      }

      const response = await axios.get(
        `${API_URL}/address/my-addresses`,
        getConfig()
      );

      setAddresses(response.data.data || []);
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        setErrorMsg(
          error.response?.data?.message || "Failed to load addresses!"
        );
      } else {
        setErrorMsg("Something went wrong!");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAddresses();
  }, []);

  // Open Add Address Form
  const handleAddAddress = () => {
    setFormData(emptyForm);
    setEditingId(null);
    setErrorMsg("");
    setSuccessMsg("");
    setShowForm(true);
  };

  // Open Edit Address Form
  const handleEditAddress = (address: Address) => {
    setFormData({
      line1: address.line1,
      city: address.city,
      country: address.country,
      phone: address.phone,
    });

    setEditingId(address.addressId);
    setErrorMsg("");
    setSuccessMsg("");
    setShowForm(true);
  };

  // Add or Update Address
  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    try {
      setSaving(true);
      setErrorMsg("");
      setSuccessMsg("");

      const token = getToken();

      if (!token) {
        setErrorMsg("Please login first!");
        return;
      }

      const addressData = {
        line1: formData.line1,
        city: formData.city,
        country: formData.country,
        phone: formData.phone,
        isDefault:
          editingId !== null
            ? addresses.find((a) => a.addressId === editingId)?.isDefault ?? false
            : addresses.length === 0,
      };

      if (editingId !== null) {
        // Update existing address
        await axios.patch(
          `${API_URL}/address/my-addresses/${editingId}`,
          addressData,
          getConfig()
        );

        setSuccessMsg("Address updated successfully!");
      } else {
        // Create new address
        await axios.post(
          `${API_URL}/address/my-addresses`,
          addressData,
          getConfig()
        );

        setSuccessMsg("Address added successfully!");
      }

      setShowForm(false);
      setFormData(emptyForm);
      setEditingId(null);

      await fetchAddresses();
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        setErrorMsg(
          error.response?.data?.message || "Failed to save address!"
        );
      } else {
        setErrorMsg("Something went wrong!");
      }
    } finally {
      setSaving(false);
    }
  };

  // Delete Address
  const handleDeleteAddress = async (addressId: number) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this address?"
    );

    if (!confirmed) return;

    try {
      setErrorMsg("");
      setSuccessMsg("");

      await axios.delete(
        `${API_URL}/address/my-addresses/${addressId}`,
        getConfig()
      );

      setSuccessMsg("Address deleted successfully!");

      await fetchAddresses();
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        setErrorMsg(
          error.response?.data?.message || "Failed to delete address!"
        );
      } else {
        setErrorMsg("Something went wrong!");
      }
    }
  };

  // Set Default Address
  const handleSetDefault = async (addressId: number) => {
  try {
    await axios.patch(
      `${API_URL}/address/my-addresses/${addressId}/default`,
      {},
      getConfig()
    );

    await fetchAddresses();
  } catch (error) {
    console.error("Failed to set default address:", error);
    alert("Failed to update default address.");
  }
};

  return (
    <main className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-6xl mx-auto px-4">

        {/* Back Navigation */}
        <Link
          href="/profile"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-black mb-8"
        >
          <ArrowLeft size={18} />
          Back to Profile
        </Link>

        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              My Addresses
            </h1>

            <p className="text-gray-500 mt-2">
              Manage your saved shipping addresses.
            </p>
          </div>

          <button
            type="button"
            onClick={handleAddAddress}
            className="inline-flex items-center justify-center gap-2 bg-black text-white px-5 py-3 rounded-lg font-semibold hover:bg-gray-800 transition"
          >
            <Plus size={19} />
            Add New Address
          </button>
        </div>

        {/* Success Message */}
        {successMsg && (
          <div className="bg-green-50 border border-green-200 text-green-700 rounded-lg p-4 mb-5">
            {successMsg}
          </div>
        )}

        {/* Error Message */}
        {errorMsg && (
          <div className="bg-red-50 border border-red-200 text-red-600 rounded-lg p-4 mb-5">
            {errorMsg}
          </div>
        )}

        {/* Address Form */}
        {showForm && (
          <section className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 mb-8">

            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold">
                {editingId !== null
                  ? "Edit Address"
                  : "Add New Address"}
              </h2>

              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setEditingId(null);
                  setFormData(emptyForm);
                }}
                className="text-gray-500 hover:text-black"
              >
                <X size={22} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Street Address */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Street Address
                </label>

                <input
                  type="text"
                  required
                  value={formData.line1}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      line1: e.target.value,
                    })
                  }
                  placeholder="House, road, area"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-black"
                />
              </div>

              {/* City and Country */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                <div>
                  <label className="block text-sm font-medium mb-2">
                    City
                  </label>

                  <input
                    type="text"
                    required
                    value={formData.city}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        city: e.target.value,
                      })
                    }
                    placeholder="Enter city"
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-black"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Country
                  </label>

                  <input
                    type="text"
                    required
                    value={formData.country}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        country: e.target.value,
                      })
                    }
                    placeholder="Enter country"
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-black"
                  />
                </div>

                {/* Phone */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-2">
                    Phone Number
                  </label>

                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        phone: e.target.value,
                      })
                    }
                    placeholder="017XXXXXXXX"
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-black"
                  />
                </div>
              </div>

              {/* Form Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">

                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center justify-center gap-2 bg-black text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 disabled:opacity-50"
                >
                  <Check size={18} />
                  {saving
                    ? "Saving..."
                    : editingId !== null
                    ? "Update Address"
                    : "Save Address"}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    setEditingId(null);
                    setFormData(emptyForm);
                  }}
                  className="border border-gray-300 px-6 py-3 rounded-lg font-semibold hover:bg-gray-50"
                >
                  Cancel
                </button>
              </div>
            </form>
          </section>
        )}

        {/* Saved Addresses */}
        {loading ? (
          <p className="text-center text-gray-500 py-10">
            Loading addresses...
          </p>
        ) : addresses.length === 0 ? (
          <div className="bg-white border border-gray-200 rounded-xl p-12 text-center">

            <MapPin
              size={45}
              className="mx-auto text-gray-400 mb-4"
            />

            <h2 className="text-xl font-semibold">
              No Saved Addresses
            </h2>

            <p className="text-gray-500 mt-2">
              Add an address to make your checkout process easier.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {addresses.map((address) => (
              <div
                key={address.addressId}
                className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm"
              >

                {/* Address Header */}
                <div className="flex items-center justify-between mb-5">

                  <div className="flex items-center gap-3">
                    <div className="bg-gray-100 p-3 rounded-full">
                      <MapPin size={22} />
                    </div>

                    <h3 className="font-semibold text-lg">
                      Address #{address.addressId}
                    </h3>
                  </div>

                  {address.isDefault && (
                    <span className="bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full">
                      Default
                    </span>
                  )}
                </div>

                {/* Address Details */}
                <div className="space-y-3 text-gray-600">

                  <p className="font-medium text-gray-900">
                    {address.line1}
                  </p>

                  <p>
                    {address.city}, {address.country}
                  </p>

                  <div className="flex items-center gap-2">
                    <Phone size={16} />
                    {address.phone}
                  </div>
                </div>

                {/* Actions */}
                <div className="border-t border-gray-100 mt-6 pt-5 flex flex-wrap gap-3">

                  <button
                    type="button"
                    onClick={() => handleEditAddress(address)}
                    className="inline-flex items-center gap-2 text-sm font-semibold border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-50"
                  >
                    <Edit size={15} />
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      handleDeleteAddress(address.addressId)
                    }
                    className="inline-flex items-center gap-2 text-sm font-semibold text-red-600 border border-red-200 px-4 py-2 rounded-lg hover:bg-red-50"
                  >
                    <Trash2 size={15} />
                    Delete
                  </button>

                  {!address.isDefault && (
                    <button
                      type="button"
                      onClick={() =>
                        handleSetDefault(address.addressId)
                      }
                      className="text-sm font-semibold text-black hover:underline"
                    >
                      Set as Default
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Address Count */}
        {!loading && (
          <p className="text-sm text-gray-500 mt-6">
            Total saved addresses: {addresses.length}
          </p>
        )}
      </div>
    </main>
  );
}
