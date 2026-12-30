
"use client";

import React, { useState } from "react";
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
} from "lucide-react";

export default function AdminProfilePage() {
  const [profile, setProfile] = useState({
    name: "Admin User",
    email: "admin@example.com",
  });

  const [passwords, setPasswords] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  const [profileMessage, setProfileMessage] = useState("");
  const [passwordMessage, setPasswordMessage] = useState("");
  const [profileError, setProfileError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const handleProfileChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const handlePasswordChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setPasswords({
      ...passwords,
      [e.target.name]: e.target.value,
    });
  };

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    setProfileMessage("");
    setProfileError("");

    if (!profile.name.trim()) {
      setProfileError("Name is required.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email)) {
      setProfileError("Please enter a valid email address.");
      return;
    }

    setProfileMessage("Profile updated successfully (demo only).");
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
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
      setPasswordError("New password must contain at least 8 characters.");
      return;
    }

    if (passwords.newPassword === passwords.currentPassword) {
      setPasswordError(
        "Your new password must be different from your current password."
      );
      return;
    }

    if (passwords.newPassword !== passwords.confirmPassword) {
      setPasswordError("New password and confirmation do not match.");
      return;
    }

    setPasswordMessage("Password validated (demo only).");

    setPasswords({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
  };

  const togglePassword = (
    field: "current" | "new" | "confirm"
  ) => {
    setShowPasswords({
      ...showPasswords,
      [field]: !showPasswords[field],
    });
  };

  const inputClass =
    "w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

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
          {/* Profile Summary */}
          <div className="space-y-6">
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="flex flex-col items-center text-center">
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                  <UserCircle size={60} />
                </div>

                <h2 className="mt-4 text-xl font-bold text-gray-900">
                  {profile.name || "Admin User"}
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Administrator
                </p>

                <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700">
                  <CheckCircle size={14} />
                  Active Account
                </div>
              </div>

              <div className="mt-6 border-t border-gray-100 pt-5">
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <Mail size={17} className="text-gray-400" />
                  <span className="break-all">{profile.email}</span>
                </div>

                <div className="mt-4 flex items-center gap-3 text-sm text-gray-600">
                  <ShieldCheck size={17} className="text-gray-400" />
                  <span>Administrator Access</span>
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

                  <span className="text-xs font-semibold text-green-600">
                    Active
                  </span>
                </div>

                <div className="border-t border-gray-100 pt-4">
                  <p className="text-sm font-medium text-gray-800">
                    Password Protection
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    Password is not displayed for security reasons.
                  </p>
                </div>

                <div className="border-t border-gray-100 pt-4">
                  <p className="text-sm font-medium text-gray-800">
                    Account Role
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    Administrator
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Forms */}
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
                    />
                  </div>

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
                    />
                  </div>

                  {profileError && (
                    <div className="flex items-center gap-2 rounded-lg bg-red-50 p-3 text-sm text-red-600">
                      <AlertCircle size={17} />
                      {profileError}
                    </div>
                  )}

                  {profileMessage && (
                    <div className="flex items-center gap-2 rounded-lg bg-green-50 p-3 text-sm text-green-700">
                      <CheckCircle size={17} />
                      {profileMessage}
                    </div>
                  )}

                  <div className="flex justify-end border-t border-gray-100 pt-5">
                    <button
                      type="submit"
                      className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                    >
                      <Save size={17} />
                      Save Changes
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
                          showPasswords.current ? "text" : "password"
                        }
                        value={passwords.currentPassword}
                        onChange={handlePasswordChange}
                        placeholder="Enter current password"
                        className={`${inputClass} pl-10 pr-12`}
                      />

                      <button
                        type="button"
                        onClick={() => togglePassword("current")}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                        aria-label={
                          showPasswords.current
                            ? "Hide current password"
                            : "Show current password"
                        }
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
                        type={showPasswords.new ? "text" : "password"}
                        value={passwords.newPassword}
                        onChange={handlePasswordChange}
                        placeholder="Enter new password"
                        className={`${inputClass} pl-10 pr-12`}
                      />

                      <button
                        type="button"
                        onClick={() => togglePassword("new")}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                        aria-label={
                          showPasswords.new
                            ? "Hide new password"
                            : "Show new password"
                        }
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
                          showPasswords.confirm ? "text" : "password"
                        }
                        value={passwords.confirmPassword}
                        onChange={handlePasswordChange}
                        placeholder="Confirm new password"
                        className={`${inputClass} pl-10 pr-12`}
                      />

                      <button
                        type="button"
                        onClick={() => togglePassword("confirm")}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                        aria-label={
                          showPasswords.confirm
                            ? "Hide confirmation password"
                            : "Show confirmation password"
                        }
                      >
                        {showPasswords.confirm ? (
                          <EyeOff size={19} />
                        ) : (
                          <Eye size={19} />
                        )}
                      </button>
                    </div>
                  </div>

                  {passwordError && (
                    <div className="flex items-center gap-2 rounded-lg bg-red-50 p-3 text-sm text-red-600">
                      <AlertCircle size={17} />
                      {passwordError}
                    </div>
                  )}

                  {passwordMessage && (
                    <div className="flex items-center gap-2 rounded-lg bg-green-50 p-3 text-sm text-green-700">
                      <CheckCircle size={17} />
                      {passwordMessage}
                    </div>
                  )}

                  <div className="flex justify-end border-t border-gray-100 pt-5">
                    <button
                      type="submit"
                      className="flex items-center gap-2 rounded-lg bg-purple-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-purple-700"
                    >
                      <LockKeyhole size={17} />
                      Update Password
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
