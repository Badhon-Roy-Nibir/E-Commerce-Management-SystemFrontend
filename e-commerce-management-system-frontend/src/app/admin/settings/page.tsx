
"use client";

import { useState } from "react";
import {
  Settings,
  Store,
  Mail,
  Phone,
  MapPin,
  Save,
  RotateCcw,
  Truck,
  Percent,
  Coins,
} from "lucide-react";

interface StoreSettings {
  storeName: string;
  email: string;
  phone: string;
  address: string;
  currency: string;
  taxRate: number;
  shippingFee: number;
}

const initialSettings: StoreSettings = {
  storeName: "My E-Commerce Store",
  email: "support@mystore.com",
  phone: "+880 1XXXXXXXXX",
  address: "Dhaka, Bangladesh",
  currency: "BDT",
  taxRate: 5,
  shippingFee: 100,
};

export default function AdminSettingsPage() {
  const [settings, setSettings] =
    useState<StoreSettings>(initialSettings);

  const [message, setMessage] = useState("");

  const handleChange = (
    field: keyof StoreSettings,
    value: string | number
  ) => {
    setSettings((previous) => ({
      ...previous,
      [field]: value,
    }));
    setMessage("");
  };

  const handleSave = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (
      !settings.storeName.trim() ||
      !settings.email.trim() ||
      !settings.phone.trim() ||
      !settings.address.trim()
    ) {
      setMessage("Please fill in all required fields.");
      return;
    }

    if (settings.taxRate < 0 || settings.shippingFee < 0) {
      setMessage("Tax rate and shipping fee cannot be negative.");
      return;
    }

    // Demo only: settings are not saved to the backend.
    setMessage("Settings saved successfully for this session.");
  };

  const handleReset = () => {
    setSettings(initialSettings);
    setMessage("");
  };

  return (
    <div className="min-h-full bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-5xl">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-indigo-100 p-3">
              <Settings className="h-7 w-7 text-indigo-600" />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Store Settings
              </h1>
              <p className="mt-1 text-sm text-gray-500">
                Manage your store information and general configuration.
              </p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSave} className="space-y-6">
          {/* Store Information */}
          <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-6 flex items-center gap-3 border-b border-gray-100 pb-4">
              <Store className="h-5 w-5 text-indigo-600" />
              <div>
                <h2 className="font-semibold text-gray-900">
                  Store Information
                </h2>
                <p className="text-sm text-gray-500">
                  Basic information about your business.
                </p>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Store Name
                </label>
                <input
                  type="text"
                  value={settings.storeName}
                  onChange={(e) =>
                    handleChange("storeName", e.target.value)
                  }
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Contact Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />
                  <input
                    type="email"
                    value={settings.email}
                    onChange={(e) =>
                      handleChange("email", e.target.value)
                    }
                    required
                    className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-4 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Contact Phone
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />
                  <input
                    type="tel"
                    value={settings.phone}
                    onChange={(e) =>
                      handleChange("phone", e.target.value)
                    }
                    required
                    className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-4 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Store Address
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    value={settings.address}
                    onChange={(e) =>
                      handleChange("address", e.target.value)
                    }
                    required
                    className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-4 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Financial Settings */}
          <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-6 flex items-center gap-3 border-b border-gray-100 pb-4">
              <Coins className="h-5 w-5 text-indigo-600" />
              <div>
                <h2 className="font-semibold text-gray-900">
                  Financial Settings
                </h2>
                <p className="text-sm text-gray-500">
                  Configure currency, tax, and shipping charges.
                </p>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Currency
                </label>
                <select
                  value={settings.currency}
                  onChange={(e) =>
                    handleChange("currency", e.target.value)
                  }
                  className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500"
                >
                  <option value="BDT">BDT (৳)</option>
                  <option value="USD">USD ($)</option>
                  <option value="EUR">EUR (€)</option>
                  <option value="INR">INR (₹)</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Tax Rate (%)
                </label>
                <div className="relative">
                  <Percent className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={settings.taxRate}
                    onChange={(e) =>
                      handleChange("taxRate", Number(e.target.value))
                    }
                    className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-4 text-sm outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Shipping Fee
                </label>
                <div className="relative">
                  <Truck className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={settings.shippingFee}
                    onChange={(e) =>
                      handleChange("shippingFee", Number(e.target.value))
                    }
                    className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-4 text-sm outline-none focus:border-indigo-500"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Notification */}
          {message && (
            <div
              className={`rounded-lg p-4 text-sm ${
                message.includes("successfully")
                  ? "bg-green-50 text-green-700"
                  : "bg-red-50 text-red-700"
              }`}
            >
              {message}
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
            <button
              type="button"
              onClick={handleReset}
              className="flex items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-5 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              <RotateCcw className="h-4 w-4" />
              Reset
            </button>

            <button
              type="submit"
              className="flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-3 text-sm font-medium text-white hover:bg-indigo-700"
            >
              <Save className="h-4 w-4" />
              Save Settings
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
