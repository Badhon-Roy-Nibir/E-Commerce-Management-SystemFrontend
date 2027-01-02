
"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import {
  User,
  Mail,
  Shield,
  MapPin,
  Phone,
  ArrowLeft,
  Edit,
  CheckCircle,
  XCircle,
  LogOut,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

interface Address {
  addressId: number;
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
  address?: Address[];
}

export default function ProfilePage() {
  const router = useRouter();

  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  // Logout function
  const handleLogout = () => {
    const confirmed = window.confirm(
      "Are you sure you want to logout?"
    );

    if (!confirmed) return;

    // Remove authentication token
    localStorage.removeItem("access_token");
    sessionStorage.removeItem("access_token");

    // Redirect to main homepage
    router.replace("/");
  };

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token =
          localStorage.getItem("access_token") ||
          sessionStorage.getItem("access_token");

        if (!token) {
          router.replace("/login");
          return;
        }

        const response = await axios.get(`${API_URL}/auth/me`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setProfile(response.data);
      } catch (error) {
        console.error("Failed to load profile:", error);
        setProfile(null);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-500 text-lg">
          Loading profile...
        </p>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center gap-4">
        <p className="text-gray-600">
          Profile information could not be loaded.
        </p>

        <button
          onClick={() => router.push("/login")}
          className="rounded-lg bg-blue-600 px-5 py-2.5 text-white hover:bg-blue-700"
        >
          Back to Login
        </button>
      </div>
    );
  }

  const roleName =
    typeof profile.role === "string"
      ? profile.role
      : profile.role?.name || "User";

  const addresses = profile.address || [];

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">

        {/* Page Heading */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              My Profile
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              View and manage your personal account information.
            </p>
          </div>

          <span
            className={`flex w-fit items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ${
              profile.isActive
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {profile.isActive ? (
              <CheckCircle size={17} />
            ) : (
              <XCircle size={17} />
            )}

            {profile.isActive
              ? "Active Account"
              : "Inactive Account"}
          </span>
        </div>

        {/* Main Profile Card */}
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">

          {/* Profile Header */}
          <div className="border-b border-gray-200 bg-blue-50/70 p-8 sm:p-10">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full border-4 border-white bg-blue-100 shadow-sm">
                <User size={48} className="text-blue-600" />
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-800">
                  {profile.name}
                </h2>

                <div className="mt-2 flex items-center gap-2 text-gray-500">
                  <Mail size={17} />
                  <span className="text-sm">
                    {profile.email}
                  </span>
                </div>

                <div className="mt-3 inline-flex items-center gap-2 rounded-lg bg-white px-3 py-1.5 text-sm font-medium text-blue-700">
                  <Shield size={16} />
                  {roleName}
                </div>
              </div>
            </div>
          </div>

          {/* Account Information */}
          <div className="p-8 sm:p-10">
            <h3 className="mb-6 text-lg font-bold text-gray-800">
              Account Information
            </h3>

            <div className="grid gap-6 md:grid-cols-2">

              {/* User ID */}
              <div className="rounded-xl border border-gray-200 bg-gray-50 p-5">
                <div className="mb-3 flex items-center gap-2 text-blue-600">
                  <User size={19} />
                  <span className="text-sm font-semibold">
                    User ID
                  </span>
                </div>

                <p className="text-base font-medium text-gray-800">
                  #{profile.userId}
                </p>
              </div>

              {/* Full Name */}
              <div className="rounded-xl border border-gray-200 bg-gray-50 p-5">
                <div className="mb-3 flex items-center gap-2 text-blue-600">
                  <User size={19} />
                  <span className="text-sm font-semibold">
                    Full Name
                  </span>
                </div>

                <p className="text-base font-medium text-gray-800">
                  {profile.name}
                </p>
              </div>

              {/* Email */}
              <div className="rounded-xl border border-gray-200 bg-gray-50 p-5">
                <div className="mb-3 flex items-center gap-2 text-blue-600">
                  <Mail size={19} />
                  <span className="text-sm font-semibold">
                    Email Address
                  </span>
                </div>

                <p className="break-all text-base font-medium text-gray-800">
                  {profile.email}
                </p>
              </div>

              {/* Account Status */}
              <div className="rounded-xl border border-gray-200 bg-gray-50 p-5">
                <div className="mb-3 flex items-center gap-2 text-blue-600">
                  <CheckCircle size={19} />
                  <span className="text-sm font-semibold">
                    Account Status
                  </span>
                </div>

                <p
                  className={`text-base font-semibold ${
                    profile.isActive
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  {profile.isActive ? "Active" : "Inactive"}
                </p>
              </div>

            </div>

            {/* Address Section */}
            <div className="mt-10">
              <div className="mb-6 flex items-center gap-2">
                <MapPin size={21} className="text-blue-600" />

                <h3 className="text-lg font-bold text-gray-800">
                  My Addresses
                </h3>
              </div>

              {addresses.length > 0 ? (
                <div className="grid gap-5 md:grid-cols-2">
                  {addresses.map((address) => (
                    <div
                      key={address.addressId}
                      className="rounded-xl border border-gray-200 bg-gray-50 p-6"
                    >
                      <div className="mb-4 flex items-center justify-between">
                        <h4 className="font-semibold text-gray-800">
                          Address #{address.addressId}
                        </h4>

                        {address.isDefault && (
                          <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                            Default
                          </span>
                        )}
                      </div>

                      <div className="space-y-3 text-sm text-gray-600">
                        <p>
                          <span className="font-semibold text-gray-700">
                            Address:
                          </span>{" "}
                          {address.line1}
                        </p>

                        <p>
                          <span className="font-semibold text-gray-700">
                            City:
                          </span>{" "}
                          {address.city}
                        </p>

                        <p>
                          <span className="font-semibold text-gray-700">
                            Country:
                          </span>{" "}
                          {address.country}
                        </p>

                        <div className="flex items-center gap-2">
                          <Phone size={16} className="text-blue-500" />
                          {address.phone}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 p-8 text-center">
                  <MapPin
                    size={30}
                    className="mx-auto mb-3 text-gray-400"
                  />

                  <p className="font-medium text-gray-600">
                    No address added yet.
                  </p>

                  <p className="mt-1 text-sm text-gray-400">
                    You can add your address from Edit Profile.
                  </p>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-between gap-4">
  <div className="flex items-center gap-3">
    <button
      onClick={() => router.push("/")}
      className="flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-6 py-3 font-semibold text-gray-700 transition hover:bg-gray-100"
    >
      <ArrowLeft size={18} />
      Back
    </button>

    <button
      onClick={() => router.push("/profile/edit")}
      className="flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
    >
      <Edit size={18} />
      Edit Profile
    </button>
  </div>

  <button
  onClick={handleLogout}
  className="flex items-center gap-2 rounded-lg bg-red-600 px-6 py-3 font-semibold text-white transition hover:bg-red-700"
>
  Logout
</button>
</div>
          </div>
        </div>
      </div>
    </div>
  );
}
