
"use client";

import { useMemo, useState } from "react";
import {
  Search,
  Users,
  UserCheck,
  UserX,
  Eye,
  X,
  Mail,
  ShieldCheck,
  ToggleLeft,
  ToggleRight,
} from "lucide-react";

type Customer = {
  userId: number;
  name: string;
  email: string;
  isActive: boolean;
};

const initialCustomers: Customer[] = [
  {
    userId: 1,
    name: "Rahim Ahmed",
    email: "rahim@gmail.com",
    isActive: true,
  },
  {
    userId: 2,
    name: "Nusrat Jahan",
    email: "nusrat@gmail.com",
    isActive: true,
  },
  {
    userId: 3,
    name: "Tanvir Hasan",
    email: "tanvir@gmail.com",
    isActive: false,
  },
  {
    userId: 4,
    name: "Sadia Islam",
    email: "sadia@gmail.com",
    isActive: true,
  },
  {
    userId: 5,
    name: "Imran Hossain",
    email: "imran@gmail.com",
    isActive: true,
  },
  {
    userId: 6,
    name: "Ayesha Rahman",
    email: "ayesha@gmail.com",
    isActive: false,
  },
  {
    userId: 7,
    name: "Fahim Chowdhury",
    email: "fahim@gmail.com",
    isActive: true,
  },
];

export default function AdminUsersPage() {
  const [customers, setCustomers] =
    useState<Customer[]>(initialCustomers);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedCustomer, setSelectedCustomer] =
    useState<Customer | null>(null);

  const totalCustomers = customers.length;

  const activeCustomers = customers.filter(
    (customer) => customer.isActive
  ).length;

  const inactiveCustomers = customers.filter(
    (customer) => !customer.isActive
  ).length;

  const filteredCustomers = useMemo(() => {
    return customers.filter((customer) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        customer.name.toLowerCase().includes(search) ||
        customer.email.toLowerCase().includes(search) ||
        String(customer.userId).includes(search);

      const matchesStatus =
        statusFilter === "All" ||
        (statusFilter === "Active" && customer.isActive) ||
        (statusFilter === "Inactive" && !customer.isActive);

      return matchesSearch && matchesStatus;
    });
  }, [customers, searchTerm, statusFilter]);

  const toggleCustomerStatus = (userId: number) => {
    setCustomers((currentCustomers) =>
      currentCustomers.map((customer) =>
        customer.userId === userId
          ? { ...customer, isActive: !customer.isActive }
          : customer
      )
    );

    setSelectedCustomer((currentCustomer) =>
      currentCustomer?.userId === userId
        ? { ...currentCustomer, isActive: !currentCustomer.isActive }
        : currentCustomer
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-7">

        {/* Header */}
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-gray-500">
            <Users size={16} />
            <span>Admin</span>
            <span>/</span>
            <span>Customers</span>
          </div>

          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            Customer Management
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            View customer accounts and manage their account status.
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">
                  Total Customers
                </p>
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
                <p className="text-sm text-gray-500">
                  Active Customers
                </p>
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
                <p className="text-sm text-gray-500">
                  Inactive Customers
                </p>
                <h2 className="mt-2 text-2xl font-bold text-gray-900">
                  {inactiveCustomers}
                </h2>
              </div>

              <div className="rounded-lg bg-red-50 p-3 text-red-600">
                <UserX size={24} />
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by customer name, email or ID..."
                className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
            >
              <option value="All">All Account Statuses</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </div>

        {/* Customer Table */}
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="flex flex-col gap-2 border-b border-gray-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="font-semibold text-gray-900">
              Registered Customers
            </h2>

            <p className="text-sm text-gray-500">
              Showing {filteredCustomers.length} of {totalCustomers} customers
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-5 py-4 font-semibold">
                    Customer
                  </th>
                  <th className="px-5 py-4 font-semibold">
                    User ID
                  </th>
                  <th className="px-5 py-4 font-semibold">
                    Email Address
                  </th>
                  <th className="px-5 py-4 font-semibold">
                    Account Status
                  </th>
                  <th className="px-5 py-4 text-right font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredCustomers.map((customer) => (
                  <tr
                    key={customer.userId}
                    className="transition hover:bg-gray-50"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
                          {customer.name
                            .split(" ")
                            .map((word) => word[0])
                            .slice(0, 2)
                            .join("")
                            .toUpperCase()}
                        </div>

                        <span className="font-semibold text-gray-900">
                          {customer.name}
                        </span>
                      </div>
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      #{customer.userId}
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {customer.email}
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
                          onClick={() =>
                            setSelectedCustomer(customer)
                          }
                          title="View customer"
                          className="rounded-lg border border-gray-200 p-2 text-blue-600 transition hover:bg-blue-50"
                        >
                          <Eye size={16} />
                        </button>

                        <button
                          onClick={() =>
                            toggleCustomerStatus(customer.userId)
                          }
                          title={
                            customer.isActive
                              ? "Deactivate customer"
                              : "Activate customer"
                          }
                          className={`rounded-lg border border-gray-200 p-2 transition ${
                            customer.isActive
                              ? "text-red-600 hover:bg-red-50"
                              : "text-green-600 hover:bg-green-50"
                          }`}
                        >
                          {customer.isActive ? (
                            <ToggleRight size={18} />
                          ) : (
                            <ToggleLeft size={18} />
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
                      No customers found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Customer Details Modal */}
        {selectedCustomer && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-md rounded-xl bg-white shadow-xl">
              <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
                <div>
                  <h2 className="text-lg font-bold text-gray-900">
                    Customer Details
                  </h2>
                  <p className="mt-1 text-xs text-gray-500">
                    Customer account information
                  </p>
                </div>

                <button
                  onClick={() => setSelectedCustomer(null)}
                  className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                  aria-label="Close customer details"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-5 p-6">
                <div className="flex flex-col items-center text-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-blue-100 text-xl font-bold text-blue-700">
                    {selectedCustomer.name
                      .split(" ")
                      .map((word) => word[0])
                      .slice(0, 2)
                      .join("")
                      .toUpperCase()}
                  </div>

                  <h3 className="mt-3 text-lg font-bold text-gray-900">
                    {selectedCustomer.name}
                  </h3>

                  <p className="text-sm text-gray-500">
                    Customer ID: #{selectedCustomer.userId}
                  </p>

                  <span
                    className={`mt-3 rounded-full px-3 py-1 text-xs font-semibold ${
                      selectedCustomer.isActive
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {selectedCustomer.isActive ? "Active Account" : "Inactive Account"}
                  </span>
                </div>

                <div className="space-y-4 rounded-lg bg-gray-50 p-4">
                  <div className="flex items-start gap-3">
                    <Mail
                      size={18}
                      className="mt-0.5 text-gray-500"
                    />
                    <div>
                      <p className="text-xs text-gray-500">
                        Email Address
                      </p>
                      <p className="mt-1 text-sm font-medium text-gray-800">
                        {selectedCustomer.email}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <ShieldCheck
                      size={18}
                      className="mt-0.5 text-gray-500"
                    />
                    <div>
                      <p className="text-xs text-gray-500">
                        Account Status
                      </p>
                      <p className="mt-1 text-sm font-medium text-gray-800">
                        {selectedCustomer.isActive
                          ? "Active"
                          : "Inactive"}
                      </p>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() =>
                    toggleCustomerStatus(selectedCustomer.userId)
                  }
                  className={`flex w-full items-center justify-center gap-2 rounded-lg py-3 text-sm font-semibold text-white transition ${
                    selectedCustomer.isActive
                      ? "bg-red-600 hover:bg-red-700"
                      : "bg-green-600 hover:bg-green-700"
                  }`}
                >
                  {selectedCustomer.isActive
                    ? "Deactivate Account"
                    : "Activate Account"}
                </button>

                <button
                  onClick={() => setSelectedCustomer(null)}
                  className="w-full rounded-lg border border-gray-300 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50"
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
