
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Users,
  Search,
  RefreshCw,
  Eye,
  Trash2,
  X,
  UserCheck,
  UserX,
  Mail,
  MapPin,
  Phone,
  Filter,
  Loader2,
  ShieldCheck,
  User,
} from "lucide-react";
import api from "@/lib/axios";

interface Address {
  city?: string;
  country?: string;
  line1?: string;
  phone?: string;
  isDefault?: boolean;
}

interface Customer {
  userId: number;
  name: string;
  email: string;
  isActive: boolean;
  roleName?: string;
  address?: Address | Address[];
}

const getToken = () => {
  if (typeof window === "undefined") return null;

  return (
    localStorage.getItem("access_token") ||
    sessionStorage.getItem("access_token")
  );
};

const getAddress = (address?: Address | Address[]) => {
  if (!address) return undefined;

  if (Array.isArray(address)) {
    return address.find((item) => item.isDefault) || address[0];
  }

  return address;
};

export default function AdminCustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [pageError, setPageError] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [roleFilter, setRoleFilter] = useState("All");

  const [selectedCustomer, setSelectedCustomer] =
    useState<Customer | null>(null);

  const [updatingId, setUpdatingId] = useState<number | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  // Fetch customers
  const fetchCustomers = useCallback(async () => {
    try {
      setLoading(true);
      setPageError("");

      const token = getToken();

      if (!token) {
        setPageError("Please log in first. Authentication token not found.");
        return;
      }

      const response = await api.get("/users/Get-users", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const responseData = response.data?.data ?? response.data;

      setCustomers(
        Array.isArray(responseData)
          ? responseData.map((customer: any) => ({
              ...customer,
              isActive: customer.isActive ?? customer.iaActive ?? false,
            }))
          : []
      );
    } catch (err: any) {
      console.error("Failed to fetch customers:", err);

      setPageError(
        err.response?.data?.message || "Failed to load customers."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCustomers();
  }, [fetchCustomers]);

  // Statistics
  const totalCustomers = customers.length;

  const activeCustomers = customers.filter(
    (customer) => customer.isActive
  ).length;

  const inactiveCustomers = customers.filter(
    (customer) => !customer.isActive
  ).length;

  const customerRoles = customers.filter(
    (customer) => customer.roleName?.toLowerCase() === "customer"
  ).length;

  // Search and filters
  const filteredCustomers = useMemo(() => {
    return customers.filter((customer) => {
      const matchesSearch =
        customer.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        customer.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        String(customer.userId).includes(searchTerm);

      const matchesStatus =
        statusFilter === "All" ||
        (statusFilter === "Active" && customer.isActive) ||
        (statusFilter === "Inactive" && !customer.isActive);

      const matchesRole =
        roleFilter === "All" ||
        customer.roleName?.toLowerCase() === roleFilter.toLowerCase();

      return matchesSearch && matchesStatus && matchesRole;
    });
  }, [customers, searchTerm, statusFilter, roleFilter]);

  // Toggle customer account
  const toggleCustomerStatus = async (customer: Customer) => {
    const action = customer.isActive ? "deactivate" : "activate";

    const confirmed = window.confirm(
      `Are you sure you want to ${action} ${customer.name}'s account?`
    );

    if (!confirmed) return;

    try {
      setUpdatingId(customer.userId);

      const token = getToken();

      if (!token) {
        alert("Authentication required. Please log in again.");
        return;
      }

      const response = await api.patch(
        `/users/toggleActive/${customer.userId}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const updatedStatus =
        response.data?.data?.isActive ?? !customer.isActive;

      setCustomers((previous) =>
        previous.map((item) =>
          item.userId === customer.userId
            ? { ...item, isActive: updatedStatus }
            : item
        )
      );

      setSelectedCustomer((previous) =>
        previous?.userId === customer.userId
          ? { ...previous, isActive: updatedStatus }
          : previous
      );
    } catch (err: any) {
      console.error("User status update failed:", err);

      alert(
        err.response?.data?.message ||
          "Failed to update user status."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  // Delete customer
  const deleteCustomer = async (customer: Customer) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${customer.name}'s account?`
    );

    if (!confirmed) return;

    try {
      setDeletingId(customer.userId);

      const token = getToken();

      if (!token) {
        alert("Authentication required. Please log in again.");
        return;
      }

      await api.delete(`/users/delete-user/${customer.userId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setCustomers((previous) =>
        previous.filter((item) => item.userId !== customer.userId)
      );

      if (selectedCustomer?.userId === customer.userId) {
        setSelectedCustomer(null);
      }
    } catch (err: any) {
      console.error("Customer deletion failed:", err);

      alert(
        err.response?.data?.message ||
          "Failed to delete customer."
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
              <Users size={16} />
              <span>Admin</span>
              <span>/</span>
              <span>Users</span>
            </div>

            <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
              Users Management
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Manage user accounts and monitor account activity.
            </p>
          </div>

          <button
            onClick={fetchCustomers}
            disabled={loading}
            className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:opacity-50"
          >
            <RefreshCw
              size={18}
              className={loading ? "animate-spin" : ""}
            />
            Refresh users
          </button>
        </div>

        {/* Error */}
        {pageError && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {pageError}
            <button
              onClick={fetchCustomers}
              className="ml-3 font-semibold underline"
            >
              Retry
            </button>
          </div>
        )}

        {/* Summary Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Users</p>
                <h2 className="mt-2 text-2xl font-bold text-gray-900">
                  {totalCustomers}
                </h2>
              </div>
              <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
                <Users size={24} />
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Active Accounts</p>
                <h2 className="mt-2 text-2xl font-bold text-gray-900">
                  {activeCustomers}
                </h2>
              </div>
              <div className="rounded-lg bg-green-50 p-3 text-green-600">
                <UserCheck size={24} />
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Inactive Accounts</p>
                <h2 className="mt-2 text-2xl font-bold text-gray-900">
                  {inactiveCustomers}
                </h2>
              </div>
              <div className="rounded-lg bg-red-50 p-3 text-red-600">
                <UserX size={24} />
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">User Accounts</p>
                <h2 className="mt-2 text-2xl font-bold text-gray-900">
                  {customerRoles}
                </h2>
              </div>
              <div className="rounded-lg bg-purple-50 p-3 text-purple-600">
                <ShieldCheck size={24} />
              </div>
            </div>
          </div>

        </div>

        {/* Search and Filters */}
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
                placeholder="Search name, email or ID..."
                className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div className="relative">
              <Filter
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full appearance-none rounded-lg border border-gray-300 bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-500"
              >
                <option value="All">All Account Statuses</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>

            <div className="relative">
              <Filter
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                className="w-full appearance-none rounded-lg border border-gray-300 bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-500"
              >
                <option value="All">All Roles</option>
                <option value="Customer">Customer</option>
                <option value="Manager">Manager</option>
                <option value="Admin">Admin</option>
              </select>
            </div>

          </div>
        </div>

        {/* Customer Table */}
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

          <div className="flex flex-col gap-2 border-b border-gray-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="font-semibold text-gray-900">
              All Users
            </h2>

            <p className="text-sm text-gray-500">
              Showing {filteredCustomers.length} of {totalCustomers} users
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-5 py-4 font-semibold">Users</th>
                  <th className="px-5 py-4 font-semibold">User ID</th>
                  <th className="px-5 py-4 font-semibold">Role</th>
                  <th className="px-5 py-4 font-semibold">Status</th>
                  <th className="px-5 py-4 text-right font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">

                {loading ? (
                  <tr>
                    <td colSpan={5} className="px-5 py-12 text-center text-gray-500">
                      <Loader2 className="mx-auto mb-2 animate-spin" />
                      Loading users...
                    </td>
                  </tr>
                ) : (
                  <>
                    {filteredCustomers.map((customer) => (
                      <tr
                        key={customer.userId}
                        className="transition hover:bg-gray-50"
                      >
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                              <User size={19} />
                            </div>

                            <div>
                              <p className="font-semibold text-gray-900">
                                {customer.name}
                              </p>
                              <p className="text-xs text-gray-500">
                                {customer.email || "Email unavailable"}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-5 py-4 font-medium text-gray-700">
                          #{customer.userId}
                        </td>

                        <td className="px-5 py-4">
                          <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                            {customer.roleName || "Customer"}
                          </span>
                        </td>

                        <td className="px-5 py-4">
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                              customer.isActive
                                ? "bg-green-100 text-green-700"
                                : "bg-red-100 text-red-700"
                            }`}
                          >
                            {customer.isActive ? "Active" : "Inactive"}
                          </span>
                        </td>

                        <td className="px-5 py-4">
                          <div className="flex justify-end gap-2">

                            <button
                              onClick={() => setSelectedCustomer(customer)}
                              title="View customer"
                              className="rounded-lg border border-gray-200 p-2 text-blue-600 transition hover:bg-blue-50"
                            >
                              <Eye size={16} />
                            </button>

                            <button
                              onClick={() => toggleCustomerStatus(customer)}
                              disabled={updatingId === customer.userId}
                              title={
                                customer.isActive
                                  ? "Deactivate account"
                                  : "Activate account"
                              }
                              className="rounded-lg border border-gray-200 p-2 text-orange-600 transition hover:bg-orange-50 disabled:opacity-50"
                            >
                              {updatingId === customer.userId ? (
                                <Loader2 size={16} className="animate-spin" />
                              ) : customer.isActive ? (
                                <UserX size={16} />
                              ) : (
                                <UserCheck size={16} />
                              )}
                            </button>

                            <button
                              onClick={() => deleteCustomer(customer)}
                              disabled={deletingId === customer.userId}
                              title="Delete customer"
                              className="rounded-lg border border-gray-200 p-2 text-red-600 transition hover:bg-red-50 disabled:opacity-50"
                            >
                              {deletingId === customer.userId ? (
                                <Loader2 size={16} className="animate-spin" />
                              ) : (
                                <Trash2 size={16} />
                              )}
                            </button>

                          </div>
                        </td>
                      </tr>
                    ))}

                    {filteredCustomers.length === 0 && (
                      <tr>
                        <td
                          colSpan={5}
                          className="px-5 py-12 text-center text-gray-500"
                        >
                          No users found.
                        </td>
                      </tr>
                    )}
                  </>
                )}

              </tbody>
            </table>
          </div>
        </div>

        {/* Customer Details Modal */}
        {selectedCustomer && (
          <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
            <div className="my-8 w-full max-w-lg rounded-xl bg-white shadow-xl">

              <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
                <div>
                  <h2 className="text-lg font-bold text-gray-900">
                    Customer Details
                  </h2>
                  <p className="mt-1 text-xs text-gray-500">
                    User ID #{selectedCustomer.userId}
                  </p>
                </div>

                <button
                  onClick={() => setSelectedCustomer(null)}
                  className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                  aria-label="Close modal"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-5 p-6">

                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                    <User size={28} />
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-gray-900">
                      {selectedCustomer.name}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {selectedCustomer.roleName || "Customer"}
                    </p>
                  </div>
                </div>

                <div className="space-y-4 rounded-lg border border-gray-200 bg-gray-50 p-4 text-sm">

                  <div className="flex items-start gap-3">
                    <Mail size={18} className="mt-0.5 text-gray-400" />
                    <div>
                      <p className="text-xs text-gray-500">Email Address</p>
                      <p className="font-medium text-gray-900">
                        {selectedCustomer.email || "Not available"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin size={18} className="mt-0.5 text-gray-400" />
                    <div>
                      <p className="text-xs text-gray-500">Address</p>
                      <p className="font-medium text-gray-900">
                        {getAddress(selectedCustomer.address)?.line1 ||
                          "Not available"}
                      </p>
                      <p className="text-gray-500">
                        {[
                          getAddress(selectedCustomer.address)?.city,
                          getAddress(selectedCustomer.address)?.country,
                        ]
                          .filter(Boolean)
                          .join(", ")}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone size={18} className="mt-0.5 text-gray-400" />
                    <div>
                      <p className="text-xs text-gray-500">Phone Number</p>
                      <p className="font-medium text-gray-900">
                        {getAddress(selectedCustomer.address)?.phone ||
                          "Not available"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <ShieldCheck size={18} className="mt-0.5 text-gray-400" />
                    <div>
                      <p className="text-xs text-gray-500">Account Status</p>
                      <span
                        className={`mt-1 inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                          selectedCustomer.isActive
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {selectedCustomer.isActive ? "Active" : "Inactive"}
                      </span>
                    </div>
                  </div>

                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <button
                    onClick={() => toggleCustomerStatus(selectedCustomer)}
                    disabled={updatingId === selectedCustomer.userId}
                    className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-gray-300 px-4 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-100 disabled:opacity-50"
                  >
                    {updatingId === selectedCustomer.userId ? (
                      <Loader2 size={16} className="animate-spin" />
                    ) : selectedCustomer.isActive ? (
                      <UserX size={16} />
                    ) : (
                      <UserCheck size={16} />
                    )}

                    {selectedCustomer.isActive
                      ? "Deactivate Account"
                      : "Activate Account"}
                  </button>

                  <button
                    onClick={() => deleteCustomer(selectedCustomer)}
                    disabled={deletingId === selectedCustomer.userId}
                    className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-red-700 disabled:opacity-50"
                  >
                    {deletingId === selectedCustomer.userId ? (
                      <Loader2 size={16} className="animate-spin" />
                    ) : (
                      <Trash2 size={16} />
                    )}
                    Delete User
                  </button>
                </div>

              </div>

              <div className="flex justify-end border-t border-gray-200 px-6 py-4">
                <button
                  onClick={() => setSelectedCustomer(null)}
                  className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                >
                  Close
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
