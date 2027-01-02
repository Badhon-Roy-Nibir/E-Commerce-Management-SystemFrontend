
"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import {
  User,
  Mail,
  MapPin,
  Phone,
  Save,
  ArrowLeft,
  Plus,
  Trash2,
  Shield,
  CheckCircle,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

interface Address {
  addressId?: number;
  city: string;
  country: string;
  phone: string;
  line1: string;
  isDefault: boolean;
}

interface UserProfile {
  userId: number;
  name: string;
  email: string;
  isActive: boolean;
  role?: {
    name: string;
  } | string;
}

const emptyAddress: Address = {
  city: "",
  country: "",
  phone: "",
  line1: "",
  isDefault: false,
};

export default function EditProfilePage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [profile, setProfile] = useState<UserProfile | null>(null);

  const [addresses, setAddresses] = useState<Address[]>([]);
  const [newAddress, setNewAddress] = useState<Address | null>(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const getConfig = () => {
    const token =
      localStorage.getItem("access_token") ||
      sessionStorage.getItem("access_token");

    if (!token) {
      throw new Error("Authentication token not found");
    }

    return {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
  };

  // Load logged-in user profile and addresses
  useEffect(() => {
    const fetchData = async () => {
      try {
        const config = getConfig();

        const profileResponse = await axios.get(
          `${API_URL}/auth/me`,
          config
        );

        const user = profileResponse.data;

        setProfile(user);
        setName(user.name || "");
        setEmail(user.email || "");

        const addressResponse = await axios.get(
          `${API_URL}/address/my-addresses`,
          config
        );

        const addressData =
          addressResponse.data.data ?? addressResponse.data;

        setAddresses(Array.isArray(addressData) ? addressData : []);
      } catch (error) {
        console.error("Failed to load edit profile:", error);
        alert("Unable to load profile. Please login again.");
        router.push("/login");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [router]);

  // Update an existing address
  const handleAddressChange = (
    index: number,
    field: keyof Address,
    value: string | boolean
  ) => {
    setAddresses((previous) =>
      previous.map((address, i) =>
        i === index ? { ...address, [field]: value } : address
      )
    );
  };

  // Add a new address form
  const handleAddAddress = () => {
    setNewAddress({ ...emptyAddress });
  };

  const handleNewAddressChange = (
    field: keyof Address,
    value: string | boolean
  ) => {
    setNewAddress((previous) =>
      previous ? { ...previous, [field]: value } : previous
    );
  };

  // Remove an address
  const handleRemoveAddress = async (address: Address) => {
    if (!address.addressId) {
      setNewAddress(null);
      return;
    }

    const confirmed = window.confirm(
      "Are you sure you want to delete this address?"
    );

    if (!confirmed) return;

    try {
      await axios.delete(
        `${API_URL}/address/my-addresses/${address.addressId}`,
        getConfig()
      );

      setAddresses((previous) =>
        previous.filter(
          (item) => item.addressId !== address.addressId
        )
      );

      alert("Address deleted successfully!");
    } catch (error) {
      console.error("Address deletion failed:", error);
      alert("Failed to delete address.");
    }
  };

  // Save profile and address information
  const handleSaveChanges = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!name.trim() || !email.trim()) {
      alert("Name and email cannot be empty!");
      return;
    }

    if (newAddress) {
      if (
        !newAddress.city.trim() ||
        !newAddress.country.trim() ||
        !newAddress.line1.trim() ||
        !newAddress.phone.trim()
      ) {
        alert("Please complete all new address fields.");
        return;
      }

      if (!/^01\d{9}$/.test(newAddress.phone)) {
        alert("Phone number must be an 11-digit number starting with 01.");
        return;
      }
    }

    for (const address of addresses) {
      if (
        !address.city.trim() ||
        !address.country.trim() ||
        !address.line1.trim() ||
        !address.phone.trim()
      ) {
        alert("Please complete all existing address fields.");
        return;
      }

      if (!/^01\d{9}$/.test(address.phone)) {
        alert("Each phone number must be an 11-digit number starting with 01.");
        return;
      }
    }

    try {
      setSaving(true);

      const config = getConfig();

      // 1. Update user name and email
      await axios.patch(
        `${API_URL}/users/me`,
        {
          name: name.trim(),
          email: email.trim(),
        },
        config
      );

      // 2. Update existing addresses
      for (const address of addresses) {
        if (!address.addressId) continue;

        await axios.patch(
          `${API_URL}/address/my-addresses/${address.addressId}`,
          {
            city: address.city,
            country: address.country,
            phone: address.phone,
            line1: address.line1,
            isDefault: address.isDefault,
          },
          config
        );
      }

      // 3. Create a new address if added
      if (newAddress) {
        await axios.post(
          `${API_URL}/address/my-addresses`,
          {
            city: newAddress.city,
            country: newAddress.country,
            phone: newAddress.phone,
            line1: newAddress.line1,
            isDefault: newAddress.isDefault,
          },
          config
        );
      }

      alert("Profile updated successfully!");

      router.push("/profile");
    } catch (error) {
      console.error("Profile update failed:", error);

      if (axios.isAxiosError(error)) {
        alert(
          error.response?.data?.message ||
          "Failed to update profile. Please check your information."
        );
      } else {
        alert("Failed to update profile.");
      }
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <p className="text-lg text-gray-500">
          Loading profile information...
        </p>
      </div>
    );
  }

  if (!profile) return null;

  const roleName =
    typeof profile.role === "string"
      ? profile.role
      : profile.role?.name || "User";

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">

        {/* Heading */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            Edit Profile
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Update your personal information and address details.
          </p>
        </div>

        <form onSubmit={handleSaveChanges}>
          <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">

            {/* Header */}
            <div className="flex flex-col gap-4 border-b border-gray-200 bg-blue-50/70 p-8 sm:flex-row sm:items-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-white bg-blue-100">
                <User size={40} className="text-blue-600" />
              </div>

              <div>
                <h2 className="text-xl font-bold text-gray-800">
                  {profile.name}
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Edit your account details below.
                </p>
                <span className="mt-2 inline-flex items-center gap-2 rounded-lg bg-white px-3 py-1.5 text-sm font-medium text-blue-700">
                  <Shield size={16} />
                  {roleName}
                </span>
              </div>
            </div>

            <div className="space-y-10 p-8 sm:p-10">

              {/* Personal Information */}
              <section>
                <h3 className="mb-6 text-lg font-bold text-gray-800">
                  Personal Information
                </h3>

                <div className="grid gap-6 md:grid-cols-2">

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Full Name
                    </label>

                    <div className="relative">
                      <User
                        size={18}
                        className="absolute left-3 top-3 text-blue-500"
                      />
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        maxLength={100}
                        className="w-full rounded-lg border border-gray-300 bg-white py-3 pl-10 pr-3 text-gray-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        placeholder="Enter your full name"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Email Address
                    </label>

                    <div className="relative">
                      <Mail
                        size={18}
                        className="absolute left-3 top-3 text-blue-500"
                      />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="w-full rounded-lg border border-gray-300 bg-white py-3 pl-10 pr-3 text-gray-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        placeholder="Enter your email"
                      />
                    </div>
                  </div>

                </div>
              </section>

              {/* Account Information */}
              <section className="border-t border-gray-200 pt-8">
                <h3 className="mb-5 text-lg font-bold text-gray-800">
                  Account Information
                </h3>

                <div className="grid gap-5 md:grid-cols-2">
                  {/* Account Status */}
                  <div className="rounded-xl border border-gray-200 bg-gray-50 p-5">
                    <p className="mb-2 text-sm font-semibold text-gray-500">
                      Account Status
                    </p>
                    <p
                      className={`flex items-center gap-2 font-semibold ${
                        profile.isActive
                          ? "text-green-600"
                          : "text-red-600"
                      }`}
                    >
                      <CheckCircle size={17} />
                      {profile.isActive ? "Active" : "Inactive"}
                    </p>
                  </div>
                </div>

                <p className="mt-3 text-xs text-gray-400">
                  Account status can only be managed by an administrator.
                </p>
              </section>

              {/* Existing Addresses */}
              <section className="border-t border-gray-200 pt-8">
                <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-2">
                    <MapPin size={21} className="text-blue-600" />
                    <h3 className="text-lg font-bold text-gray-800">
                      My Addresses
                    </h3>
                  </div>

                  {!newAddress && (
                    <button
                      type="button"
                      onClick={handleAddAddress}
                      className="flex items-center justify-center gap-2 rounded-lg border border-blue-600 px-4 py-2 text-sm font-semibold text-blue-600 transition hover:bg-blue-50"
                    >
                      <Plus size={17} />
                      Add New Address
                    </button>
                  )}
                </div>

                {addresses.length === 0 && !newAddress && (
                  <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 p-8 text-center">
                    <MapPin className="mx-auto mb-2 text-gray-400" size={28} />
                    <p className="text-gray-500">
                      No existing addresses found.
                    </p>
                  </div>
                )}

                <div className="space-y-6">
                  {addresses.map((address, index) => (
                    <div
                      key={address.addressId}
                      className="rounded-xl border border-gray-200 bg-gray-50 p-6"
                    >
                      <div className="mb-5 flex items-center justify-between">
                        <h4 className="font-semibold text-gray-800">
                          Address #{address.addressId}
                        </h4>

                        <button
                          type="button"
                          onClick={() => handleRemoveAddress(address)}
                          className="flex items-center gap-1 text-sm font-medium text-red-500 hover:text-red-700"
                        >
                          <Trash2 size={16} />
                          Delete
                        </button>
                      </div>

                      <div className="grid gap-5 md:grid-cols-2">

                        <div className="md:col-span-2">
                          <label className="mb-2 block text-sm font-medium text-gray-700">
                            Street Address
                          </label>
                          <input
                            type="text"
                            value={address.line1}
                            onChange={(e) =>
                              handleAddressChange(index, "line1", e.target.value)
                            }
                            required
                            className="w-full rounded-lg border border-gray-300 bg-white p-3 outline-none focus:border-blue-500"
                            placeholder="House, road, area"
                          />
                        </div>

                        <div>
                          <label className="mb-2 block text-sm font-medium text-gray-700">
                            City
                          </label>
                          <input
                            type="text"
                            value={address.city}
                            onChange={(e) =>
                              handleAddressChange(index, "city", e.target.value)
                            }
                            required
                            className="w-full rounded-lg border border-gray-300 bg-white p-3 outline-none focus:border-blue-500"
                            placeholder="Enter city"
                          />
                        </div>

                        <div>
                          <label className="mb-2 block text-sm font-medium text-gray-700">
                            Country
                          </label>
                          <input
                            type="text"
                            value={address.country}
                            onChange={(e) =>
                              handleAddressChange(index, "country", e.target.value)
                            }
                            required
                            className="w-full rounded-lg border border-gray-300 bg-white p-3 outline-none focus:border-blue-500"
                            placeholder="Enter country"
                          />
                        </div>

                        <div>
                          <label className="mb-2 block text-sm font-medium text-gray-700">
                            Phone Number
                          </label>
                          <div className="relative">
                            <Phone
                              size={17}
                              className="absolute left-3 top-3 text-blue-500"
                            />
                            <input
                              type="tel"
                              value={address.phone}
                              onChange={(e) =>
                                handleAddressChange(index, "phone", e.target.value)
                              }
                              required
                              maxLength={11}
                              className="w-full rounded-lg border border-gray-300 bg-white py-3 pl-10 pr-3 outline-none focus:border-blue-500"
                              placeholder="01712345678"
                            />
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={address.isDefault}
                            onChange={(e) =>
                              handleAddressChange(
                                index,
                                "isDefault",
                                e.target.checked
                              )
                            }
                            className="h-4 w-4 accent-blue-600"
                            id={`default-${address.addressId}`}
                          />
                          <label
                            htmlFor={`default-${address.addressId}`}
                            className="text-sm font-medium text-gray-700"
                          >
                            Set as default address
                          </label>
                        </div>

                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* New Address */}
              {newAddress && (
                <section className="rounded-xl border border-blue-200 bg-blue-50/50 p-6">
                  <div className="mb-5 flex items-center justify-between">
                    <h3 className="font-bold text-gray-800">
                      Add New Address
                    </h3>

                    <button
                      type="button"
                      onClick={() => setNewAddress(null)}
                      className="text-sm font-medium text-red-500 hover:text-red-700"
                    >
                      Cancel
                    </button>
                  </div>

                  <div className="grid gap-5 md:grid-cols-2">

                    <div className="md:col-span-2">
                      <label className="mb-2 block text-sm font-medium text-gray-700">
                        Street Address
                      </label>
                      <input
                        type="text"
                        value={newAddress.line1}
                        onChange={(e) =>
                          handleNewAddressChange("line1", e.target.value)
                        }
                        required
                        className="w-full rounded-lg border border-gray-300 bg-white p-3 outline-none focus:border-blue-500"
                        placeholder="House, road, area"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-medium text-gray-700">
                        City
                      </label>
                      <input
                        type="text"
                        value={newAddress.city}
                        onChange={(e) =>
                          handleNewAddressChange("city", e.target.value)
                        }
                        required
                        className="w-full rounded-lg border border-gray-300 bg-white p-3 outline-none focus:border-blue-500"
                        placeholder="Enter city"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-medium text-gray-700">
                        Country
                      </label>
                      <input
                        type="text"
                        value={newAddress.country}
                        onChange={(e) =>
                          handleNewAddressChange("country", e.target.value)
                        }
                        required
                        className="w-full rounded-lg border border-gray-300 bg-white p-3 outline-none focus:border-blue-500"
                        placeholder="Enter country"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-medium text-gray-700">
                        Phone Number
                      </label>
                      <div className="relative">
                        <Phone
                          size={17}
                          className="absolute left-3 top-3 text-blue-500"
                        />
                        <input
                          type="tel"
                          value={newAddress.phone}
                          onChange={(e) =>
                            handleNewAddressChange("phone", e.target.value)
                          }
                          required
                          maxLength={11}
                          className="w-full rounded-lg border border-gray-300 bg-white py-3 pl-10 pr-3 outline-none focus:border-blue-500"
                          placeholder="01712345678"
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={newAddress.isDefault}
                        onChange={(e) =>
                          handleNewAddressChange(
                            "isDefault",
                            e.target.checked
                          )
                        }
                        className="h-4 w-4 accent-blue-600"
                        id="new-default"
                      />
                      <label
                        htmlFor="new-default"
                        className="text-sm font-medium text-gray-700"
                      >
                        Set as default address
                      </label>
                    </div>

                  </div>
                </section>
              )}

              {/* Buttons */}
              <div className="flex flex-col-reverse justify-end gap-3 border-t border-gray-200 pt-7 sm:flex-row">

                <button
                  type="button"
                  onClick={() => router.push("/profile")}
                  disabled={saving}
                  className="flex items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-6 py-3 font-medium text-gray-700 transition hover:bg-gray-100 disabled:opacity-50"
                >
                  <ArrowLeft size={18} />
                  Back
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Save size={18} />
                  {saving ? "Saving Changes..." : "Save Changes"}
                </button>

              </div>

            </div>
          </div>
        </form>

      </div>
    </div>
  );
}
