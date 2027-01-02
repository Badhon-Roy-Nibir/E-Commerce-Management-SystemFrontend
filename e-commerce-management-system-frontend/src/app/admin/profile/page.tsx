
"use client";

import React, { useEffect, useState } from "react";
import {
  UserCircle,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ShieldCheck,
  Save,
  KeyRound,
  CheckCircle,
  AlertCircle,
  Loader2,
  RefreshCw,
} from "lucide-react";

import api from "@/lib/axios";

interface Profile {
  userId: number;
  name: string;
  email: string;
  roleName: string;
  isActive: boolean;
}

interface Passwords {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export default function AdminProfilePage() {
  const [profile, setProfile] = useState<Profile>({
    userId: 0,
    name: "",
    email: "",
    roleName: "Administrator",
    isActive: true,
  });

  const [passwords, setPasswords] = useState<Passwords>({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  const [loading, setLoading] = useState(true);
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);

  const [profileMessage, setProfileMessage] = useState("");
  const [passwordMessage, setPasswordMessage] = useState("");

  const [profileError, setProfileError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  // Fetch logged-in administrator details
  const fetchProfile = async () => {
    setLoading(true);
    setProfileError("");

    try {
      const token = localStorage.getItem("access_token") || sessionStorage.getItem("access_token");

if (!token) {
  throw new Error("Authentication token not found. Please log in again.");
}

      const response = await api.get("/users/me", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const user = response.data.data;

      setProfile({
        userId: user.userId,
        name: user.name || "",
        email: user.email || "",
        roleName: user.roleName || "Administrator",
        isActive: user.isActive,
      });
    } catch (error: any) {
      console.error("Profile loading failed:", error);

      setProfileError(
        error.response?.data?.message ||
          error.message ||
          "Unable to load administrator profile."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  // Profile input handler
  const handleProfileChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;

    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }));

    setProfileMessage("");
    setProfileError("");
  };

  // Password input handler
  const handlePasswordChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;

    setPasswords((prev) => ({
      ...prev,
      [name]: value,
    }));

    setPasswordMessage("");
    setPasswordError("");
  };

  // Update administrator profile
  const handleProfileSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setProfileMessage("");
    setProfileError("");

    if (!profile.name.trim()) {
      setProfileError("Name is required.");
      return;
    }

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email.trim())
    ) {
      setProfileError("Please enter a valid email address.");
      return;
    }

    setSavingProfile(true);

    try {
      const token = localStorage.getItem("access_token") || sessionStorage.getItem("access_token");

      if (!token) {
        throw new Error("Please log in again.");
      }

      const response = await api.patch(
        "/users/me",
        {
          name: profile.name.trim(),
          email: profile.email.trim(),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const updatedUser = response.data.data;

      if (updatedUser) {
        setProfile((prev) => ({
          ...prev,
          name: updatedUser.name,
          email: updatedUser.email,
        }));
      }

      setProfileMessage(
        response.data.message || "Profile updated successfully!"
      );
    } catch (error: any) {
      console.error("Profile update failed:", error);

      const message = error.response?.data?.message;

      setProfileError(
        Array.isArray(message)
          ? message.join(", ")
          : message || error.message || "Profile update failed!"
      );
    } finally {
      setSavingProfile(false);
    }
  };

  // Update administrator password
  const handlePasswordSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setPasswordMessage("");
    setPasswordError("");

    if (
      !passwords.currentPassword ||
      !passwords.newPassword ||
      !passwords.confirmPassword
    ) {
      setPasswordError("Please fill in all password fields.");
      return;
    }

    if (passwords.newPassword.length < 8) {
      setPasswordError(
        "New password must contain at least 8 characters."
      );
      return;
    }

    if (
      passwords.newPassword === passwords.currentPassword
    ) {
      setPasswordError(
        "New password must be different from your current password."
      );
      return;
    }

    if (
      passwords.newPassword !== passwords.confirmPassword
    ) {
      setPasswordError(
        "New password and confirmation do not match."
      );
      return;
    }

    setSavingPassword(true);

    try {
      const token = localStorage.getItem("access_token");

      if (!token) {
        throw new Error("Please log in again.");
      }

      const response = await api.patch(
        "/users/change-password",
        {
          currentPassword: passwords.currentPassword,
          newPassword: passwords.newPassword,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setPasswordMessage(
        response.data.message || "Password changed successfully!"
      );

      setPasswords({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });

      setShowPasswords({
        current: false,
        new: false,
        confirm: false,
      });
    } catch (error: any) {
      console.error("Password update failed:", error);

      const message = error.response?.data?.message;

      setPasswordError(
        Array.isArray(message)
          ? message.join(", ")
          : message || error.message || "Password update failed!"
      );
    } finally {
      setSavingPassword(false);
    }
  };

  // Show/hide password
  const togglePassword = (
    field: "current" | "new" | "confirm"
  ) => {
    setShowPasswords((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  const inputClass =
    "w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-gray-100";

  const passwordInputClass =
    `${inputClass} pl-10 pr-12`;

  // Loading state
  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="animate-spin text-blue-600" size={36} />
          <p className="text-sm text-gray-500">
            Loading administrator profile...
          </p>
        </div>
      </div>
    );
  }

  // Profile loading error
  if (profileError && !profile.userId) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-gray-50 p-6">
        <div className="w-full max-w-md rounded-xl border border-red-200 bg-white p-8 text-center shadow-sm">
          <AlertCircle
            size={42}
            className="mx-auto text-red-500"
          />

          <h2 className="mt-4 text-lg font-semibold text-gray-900">
            Unable to load profile
          </h2>

          <p className="mt-2 text-sm text-red-600">
            {profileError}
          </p>

          <button
            onClick={fetchProfile}
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            <RefreshCw size={16} />
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-full bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-6xl">

        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">
            Admin Profile
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Manage your administrator information and account security.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

          {/* LEFT SIDE */}
          <div className="space-y-6">

            {/* Profile Summary */}
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="flex flex-col items-center text-center">

                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                  <UserCircle size={60} />
                </div>

                <h2 className="mt-4 text-xl font-bold text-gray-900">
                  {profile.name || "Admin User"}
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  {profile.roleName}
                </p>

                <div
                  className={`mt-4 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ${
                    profile.isActive
                      ? "bg-green-50 text-green-700"
                      : "bg-red-50 text-red-700"
                  }`}
                >
                  <CheckCircle size={14} />

                  {profile.isActive
                    ? "Active Account"
                    : "Inactive Account"}
                </div>
              </div>

              <div className="mt-6 border-t border-gray-100 pt-5">

                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <Mail size={17} className="shrink-0 text-gray-400" />

                  <span className="break-all">
                    {profile.email}
                  </span>
                </div>

                <div className="mt-4 flex items-center gap-3 text-sm text-gray-600">
                  <ShieldCheck
                    size={17}
                    className="shrink-0 text-gray-400"
                  />

                  <span>{profile.roleName} Access</span>
                </div>

              </div>
            </div>

            {/* Security Information */}
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">

              <div className="mb-5 flex items-center gap-3">
                <div className="rounded-lg bg-green-100 p-2 text-green-600">
                  <ShieldCheck size={22} />
                </div>

                <h3 className="font-semibold text-gray-900">
                  Account Security
                </h3>
              </div>

              <div className="space-y-4">

                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-gray-800">
                      Account Status
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                      Current account availability
                    </p>
                  </div>

                  <span
                    className={`text-xs font-semibold ${
                      profile.isActive
                        ? "text-green-600"
                        : "text-red-600"
                    }`}
                  >
                    {profile.isActive ? "Active" : "Inactive"}
                  </span>
                </div>

                <div className="border-t border-gray-100 pt-4">
                  <p className="text-sm font-medium text-gray-800">
                    Password Protection
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    Your password is encrypted and never displayed.
                  </p>
                </div>

                <div className="border-t border-gray-100 pt-4">
                  <p className="text-sm font-medium text-gray-800">
                    Account Role
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    {profile.roleName}
                  </p>
                </div>

                <div className="border-t border-gray-100 pt-4">
                  <p className="text-sm font-medium text-gray-800">
                    User ID
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    #{profile.userId}
                  </p>
                </div>

              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="space-y-6 lg:col-span-2">

            {/* Edit Profile */}
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">

              <div className="mb-6 flex items-center gap-3">

                <div className="rounded-lg bg-blue-100 p-2 text-blue-600">
                  <UserCircle size={22} />
                </div>

                <div>
                  <h2 className="font-semibold text-gray-900">
                    Personal Information
                  </h2>

                  <p className="text-xs text-gray-500">
                    Update your administrator profile details.
                  </p>
                </div>
              </div>

              <form onSubmit={handleProfileSubmit}>
                <div className="space-y-5">

                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block text-sm font-medium text-gray-700"
                    >
                      Full Name
                    </label>

                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={profile.name}
                      onChange={handleProfileChange}
                      placeholder="Enter your full name"
                      className={inputClass}
                      required
                      disabled={savingProfile}
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-sm font-medium text-gray-700"
                    >
                      Email Address
                    </label>

                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={profile.email}
                      onChange={handleProfileChange}
                      placeholder="Enter your email"
                      className={inputClass}
                      required
                      disabled={savingProfile}
                    />
                  </div>

                  {/* Profile Error */}
                  {profileError && (
                    <div className="flex items-center gap-2 rounded-lg bg-red-50 p-3 text-sm text-red-600">
                      <AlertCircle size={17} />
                      {profileError}
                    </div>
                  )}

                  {/* Profile Success */}
                  {profileMessage && (
                    <div className="flex items-center gap-2 rounded-lg bg-green-50 p-3 text-sm text-green-700">
                      <CheckCircle size={17} />
                      {profileMessage}
                    </div>
                  )}

                  <div className="flex justify-end border-t border-gray-100 pt-5">
                    <button
                      type="submit"
                      disabled={savingProfile}
                      className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {savingProfile ? (
                        <Loader2 size={17} className="animate-spin" />
                      ) : (
                        <Save size={17} />
                      )}

                      {savingProfile
                        ? "Saving..."
                        : "Save Changes"}
                    </button>
                  </div>

                </div>
              </form>
            </div>

            {/* Change Password */}
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">

              <div className="mb-6 flex items-center gap-3">

                <div className="rounded-lg bg-purple-100 p-2 text-purple-600">
                  <KeyRound size={22} />
                </div>

                <div>
                  <h2 className="font-semibold text-gray-900">
                    Change Password
                  </h2>

                  <p className="text-xs text-gray-500">
                    Update your password to keep your account secure.
                  </p>
                </div>
              </div>

              <form onSubmit={handlePasswordSubmit}>
                <div className="space-y-5">

                  {/* Current Password */}
                  <div>
                    <label
                      htmlFor="currentPassword"
                      className="mb-2 block text-sm font-medium text-gray-700"
                    >
                      Current Password
                    </label>

                    <div className="relative">
                      <LockKeyhole
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                      />

                      <input
                        id="currentPassword"
                        name="currentPassword"
                        type={
                          showPasswords.current
                            ? "text"
                            : "password"
                        }
                        value={passwords.currentPassword}
                        onChange={handlePasswordChange}
                        placeholder="Enter current password"
                        className={passwordInputClass}
                        autoComplete="current-password"
                        disabled={savingPassword}
                      />

                      <button
                        type="button"
                        onClick={() => togglePassword("current")}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                        aria-label="Toggle current password visibility"
                      >
                        {showPasswords.current ? (
                          <EyeOff size={19} />
                        ) : (
                          <Eye size={19} />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* New Password */}
                  <div>
                    <label
                      htmlFor="newPassword"
                      className="mb-2 block text-sm font-medium text-gray-700"
                    >
                      New Password
                    </label>

                    <div className="relative">
                      <LockKeyhole
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                      />

                      <input
                        id="newPassword"
                        name="newPassword"
                        type={
                          showPasswords.new
                            ? "text"
                            : "password"
                        }
                        value={passwords.newPassword}
                        onChange={handlePasswordChange}
                        placeholder="Enter new password"
                        className={passwordInputClass}
                        autoComplete="new-password"
                        disabled={savingPassword}
                      />

                      <button
                        type="button"
                        onClick={() => togglePassword("new")}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                        aria-label="Toggle new password visibility"
                      >
                        {showPasswords.new ? (
                          <EyeOff size={19} />
                        ) : (
                          <Eye size={19} />
                        )}
                      </button>
                    </div>

                    <p className="mt-2 text-xs text-gray-500">
                      Use at least 8 characters.
                    </p>
                  </div>

                  {/* Confirm Password */}
                  <div>
                    <label
                      htmlFor="confirmPassword"
                      className="mb-2 block text-sm font-medium text-gray-700"
                    >
                      Confirm New Password
                    </label>

                    <div className="relative">
                      <LockKeyhole
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                      />

                      <input
                        id="confirmPassword"
                        name="confirmPassword"
                        type={
                          showPasswords.confirm
                            ? "text"
                            : "password"
                        }
                        value={passwords.confirmPassword}
                        onChange={handlePasswordChange}
                        placeholder="Confirm new password"
                        className={passwordInputClass}
                        autoComplete="new-password"
                        disabled={savingPassword}
                      />

                      <button
                        type="button"
                        onClick={() => togglePassword("confirm")}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                        aria-label="Toggle confirmation password visibility"
                      >
                        {showPasswords.confirm ? (
                          <EyeOff size={19} />
                        ) : (
                          <Eye size={19} />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Password Error */}
                  {passwordError && (
                    <div className="flex items-center gap-2 rounded-lg bg-red-50 p-3 text-sm text-red-600">
                      <AlertCircle size={17} />
                      {passwordError}
                    </div>
                  )}

                  {/* Password Success */}
                  {passwordMessage && (
                    <div className="flex items-center gap-2 rounded-lg bg-green-50 p-3 text-sm text-green-700">
                      <CheckCircle size={17} />
                      {passwordMessage}
                    </div>
                  )}

                  <div className="flex justify-end border-t border-gray-100 pt-5">
                    <button
                      type="submit"
                      disabled={savingPassword}
                      className="flex items-center gap-2 rounded-lg bg-purple-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {savingPassword ? (
                        <Loader2
                          size={17}
                          className="animate-spin"
                        />
                      ) : (
                        <LockKeyhole size={17} />
                      )}

                      {savingPassword
                        ? "Updating..."
                        : "Update Password"}
                    </button>
                  </div>

                </div>
              </form>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
