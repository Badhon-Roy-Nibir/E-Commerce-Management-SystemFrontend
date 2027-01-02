
"use client";

import React, { useEffect, useState } from "react";
import {
  Bell,
  Check,
  CheckCheck,
  Trash2,
  Search,
  Package,
  ShoppingCart,
  Users,
  AlertTriangle,
  ShieldCheck,
  Clock,
  Filter,
  Activity,
  X,
} from "lucide-react";

type NotificationType = "order" | "inventory" | "customer" | "security";

type Notification = {
  id: number;
  title: string;
  message: string;
  type: NotificationType;
  date: string;
  isRead: boolean;
};

type ActivityItem = {
  id: number;
  admin: string;
  action: string;
  category: string;
  date: string;
};

const STORAGE_KEY = "admin_notifications";

const initialNotifications: Notification[] = [
  {
    id: 1,
    title: "New Order Received",
    message: "A new order #ORD-1025 has been placed.",
    type: "order",
    date: "2026-12-30 10:30 AM",
    isRead: false,
  },
  {
    id: 2,
    title: "Low Stock Alert",
    message: "Wireless Headphones have reached their minimum stock level.",
    type: "inventory",
    date: "2026-12-30 09:45 AM",
    isRead: false,
  },
  {
    id: 3,
    title: "New Customer Registration",
    message: "A new customer registered an account.",
    type: "customer",
    date: "2026-12-30 09:15 AM",
    isRead: true,
  },
  {
    id: 4,
    title: "Security Notice",
    message: "An administrator account was updated.",
    type: "security",
    date: "2026-12-29 04:20 PM",
    isRead: false,
  },
  {
    id: 5,
    title: "Order Delivered",
    message: "Order #ORD-1020 was marked as delivered.",
    type: "order",
    date: "2026-12-29 02:10 PM",
    isRead: true,
  },
];

const initialActivities: ActivityItem[] = [
  {
    id: 1,
    admin: "Admin User",
    action: "Updated product Wireless Headphones",
    category: "Product",
    date: "2026-12-30 10:15 AM",
  },
  {
    id: 2,
    admin: "Admin User",
    action: "Changed order ORD-1025 status to Processing",
    category: "Order",
    date: "2026-12-30 09:50 AM",
  },
  {
    id: 3,
    admin: "Admin User",
    action: "Created a new coupon SAVE20",
    category: "Coupon",
    date: "2026-12-29 04:30 PM",
  },
  {
    id: 4,
    admin: "Admin User",
    action: "Updated customer account status",
    category: "Customer",
    date: "2026-12-29 03:45 PM",
  },
  {
    id: 5,
    admin: "Admin User",
    action: "Adjusted inventory for Samsung Galaxy",
    category: "Inventory",
    date: "2026-12-29 02:30 PM",
  },
];

export default function AdminNotificationsPage() {
  const [notifications, setNotifications] =
    useState<Notification[]>(initialNotifications);

  const [activities] = useState<ActivityItem[]>(initialActivities);

  const [isLoaded, setIsLoaded] = useState(false);

  const [notificationFilter, setNotificationFilter] = useState("All");
  const [activityFilter, setActivityFilter] = useState("All");

  const [activitySearch, setActivitySearch] = useState("");
  const [notificationSearch, setNotificationSearch] = useState("");

  const [showClearConfirmation, setShowClearConfirmation] = useState(false);

  // Load notifications from localStorage
  useEffect(() => {
    try {
      const savedNotifications = localStorage.getItem(STORAGE_KEY);

      if (savedNotifications) {
        const parsed = JSON.parse(savedNotifications);

        if (Array.isArray(parsed)) {
          setNotifications(parsed);
        }
      }
    } catch (error) {
      console.error("Failed to load notifications:", error);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Save notifications whenever they change
  useEffect(() => {
    if (!isLoaded) return;

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(notifications));
    } catch (error) {
      console.error("Failed to save notifications:", error);
    }
  }, [notifications, isLoaded]);

  const unreadCount = notifications.filter(
    (notification) => !notification.isRead
  ).length;

  const readCount = notifications.length - unreadCount;

  // Mark individual notification as read
  const markAsRead = (id: number) => {
    setNotifications((previous) =>
      previous.map((notification) =>
        notification.id === id
          ? { ...notification, isRead: true }
          : notification
      )
    );
  };

  // Mark all notifications as read
  const markAllAsRead = () => {
    setNotifications((previous) =>
      previous.map((notification) => ({
        ...notification,
        isRead: true,
      }))
    );
  };

  // Delete individual notification
  const deleteNotification = (id: number) => {
    setNotifications((previous) =>
      previous.filter((notification) => notification.id !== id)
    );
  };

  // Clear all notifications
  const clearAllNotifications = () => {
    setNotifications([]);
    setShowClearConfirmation(false);
  };

  // Filter notifications
  const filteredNotifications = notifications.filter((notification) => {
    const matchesFilter =
      notificationFilter === "All" ||
      (notificationFilter === "Unread" && !notification.isRead) ||
      (notificationFilter === "Read" && notification.isRead);

    const searchText = notificationSearch.toLowerCase();

    const matchesSearch =
      notification.title.toLowerCase().includes(searchText) ||
      notification.message.toLowerCase().includes(searchText) ||
      notification.type.toLowerCase().includes(searchText);

    return matchesFilter && matchesSearch;
  });

  // Filter activities
  const filteredActivities = activities.filter((activity) => {
    const matchesFilter =
      activityFilter === "All" ||
      activity.category === activityFilter;

    const searchText = activitySearch.toLowerCase();

    const matchesSearch =
      activity.admin.toLowerCase().includes(searchText) ||
      activity.action.toLowerCase().includes(searchText) ||
      activity.category.toLowerCase().includes(searchText);

    return matchesFilter && matchesSearch;
  });

  // Notification icon
  const getNotificationIcon = (type: NotificationType) => {
    switch (type) {
      case "order":
        return <ShoppingCart size={20} />;

      case "inventory":
        return <Package size={20} />;

      case "customer":
        return <Users size={20} />;

      case "security":
        return <ShieldCheck size={20} />;

      default:
        return <Bell size={20} />;
    }
  };

  // Notification color
  const getNotificationColor = (type: NotificationType) => {
    switch (type) {
      case "order":
        return "bg-blue-100 text-blue-600";

      case "inventory":
        return "bg-orange-100 text-orange-600";

      case "customer":
        return "bg-green-100 text-green-600";

      case "security":
        return "bg-purple-100 text-purple-600";

      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  return (
    <div className="min-h-full bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Notifications & Activity
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Monitor important updates and administrator activities.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setShowClearConfirmation(true)}
              disabled={notifications.length === 0}
              className="flex items-center justify-center gap-2 rounded-lg border border-red-200 bg-white px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Trash2 size={18} />
              Clear All
            </button>

            <button
              onClick={markAllAsRead}
              disabled={unreadCount === 0}
              className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <CheckCheck size={18} />
              Mark All as Read
            </button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">
                  Total Notifications
                </p>

                <h2 className="mt-2 text-2xl font-bold text-gray-900">
                  {notifications.length}
                </h2>
              </div>

              <div className="rounded-lg bg-blue-100 p-3 text-blue-600">
                <Bell size={23} />
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">
                  Unread Notifications
                </p>

                <h2 className="mt-2 text-2xl font-bold text-orange-600">
                  {unreadCount}
                </h2>
              </div>

              <div className="rounded-lg bg-orange-100 p-3 text-orange-600">
                <AlertTriangle size={23} />
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">
                  Read Notifications
                </p>

                <h2 className="mt-2 text-2xl font-bold text-green-600">
                  {readCount}
                </h2>
              </div>

              <div className="rounded-lg bg-green-100 p-3 text-green-600">
                <CheckCheck size={23} />
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">
                  Activity Records
                </p>

                <h2 className="mt-2 text-2xl font-bold text-purple-600">
                  {activities.length}
                </h2>
              </div>

              <div className="rounded-lg bg-purple-100 p-3 text-purple-600">
                <Activity size={23} />
              </div>
            </div>
          </div>
        </div>

        {/* Notifications Section */}
        <div className="mb-8 rounded-xl border border-gray-200 bg-white shadow-sm">

          <div className="flex flex-col justify-between gap-4 border-b border-gray-100 p-5 sm:flex-row sm:items-center">

            <div className="flex items-center gap-3">
              <Bell className="text-blue-600" size={22} />

              <div>
                <h2 className="font-semibold text-gray-900">
                  Notifications
                </h2>

                <p className="text-xs text-gray-500">
                  Your latest system updates
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">

              <div className="relative">
                <Search
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="text"
                  value={notificationSearch}
                  onChange={(e) =>
                    setNotificationSearch(e.target.value)
                  }
                  placeholder="Search notifications..."
                  className="w-full rounded-lg border border-gray-300 py-2 pl-9 pr-3 text-sm outline-none focus:border-blue-500 sm:w-52"
                />
              </div>

              <select
                value={notificationFilter}
                onChange={(e) =>
                  setNotificationFilter(e.target.value)
                }
                className="rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
              >
                <option value="All">All Notifications</option>
                <option value="Unread">Unread</option>
                <option value="Read">Read</option>
              </select>
            </div>
          </div>

          {/* Notification List */}
          <div className="divide-y divide-gray-100">

            {filteredNotifications.length > 0 ? (
              filteredNotifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`flex flex-col gap-4 p-5 transition hover:bg-gray-50 sm:flex-row sm:items-start ${
                    !notification.isRead ? "bg-blue-50/40" : ""
                  }`}
                >
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${getNotificationColor(
                      notification.type
                    )}`}
                  >
                    {getNotificationIcon(notification.type)}
                  </div>

                  <div className="min-w-0 flex-1">

                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-semibold text-gray-900">
                        {notification.title}
                      </h3>

                      {!notification.isRead && (
                        <span className="rounded-full bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-700">
                          New
                        </span>
                      )}
                    </div>

                    <p className="mt-1 text-sm text-gray-600">
                      {notification.message}
                    </p>

                    <p className="mt-2 flex items-center gap-1 text-xs text-gray-400">
                      <Clock size={13} />
                      {notification.date}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">

                    {!notification.isRead && (
                      <button
                        onClick={() => markAsRead(notification.id)}
                        title="Mark as read"
                        aria-label="Mark notification as read"
                        className="rounded-lg p-2 text-blue-600 transition hover:bg-blue-100"
                      >
                        <Check size={18} />
                      </button>
                    )}

                    <button
                      onClick={() =>
                        deleteNotification(notification.id)
                      }
                      title="Delete notification"
                      aria-label="Delete notification"
                      className="rounded-lg p-2 text-red-500 transition hover:bg-red-50"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-12 text-center">
                <Bell
                  size={35}
                  className="mx-auto text-gray-300"
                />

                <h3 className="mt-3 font-semibold text-gray-700">
                  No notifications found
                </h3>

                <p className="mt-1 text-sm text-gray-400">
                  Try changing your search or filter.
                </p>
              </div>
            )}
          </div>

          <div className="border-t border-gray-100 px-5 py-3 text-xs text-gray-500">
            Showing {filteredNotifications.length} of {notifications.length} notifications
          </div>
        </div>

        {/* Admin Activity Log */}
        <div className="rounded-xl border border-gray-200 bg-white shadow-sm">

          <div className="flex flex-col justify-between gap-4 border-b border-gray-100 p-5 sm:flex-row sm:items-center">

            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-purple-100 p-2 text-purple-600">
                <Activity size={21} />
              </div>

              <div>
                <h2 className="font-semibold text-gray-900">
                  Admin Activity Log
                </h2>

                <p className="text-xs text-gray-500">
                  Recent administrative actions
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">

              <div className="relative">
                <Search
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="text"
                  value={activitySearch}
                  onChange={(e) =>
                    setActivitySearch(e.target.value)
                  }
                  placeholder="Search activities..."
                  className="w-full rounded-lg border border-gray-300 py-2 pl-9 pr-3 text-sm outline-none focus:border-blue-500 sm:w-52"
                />
              </div>

              <div className="relative">
                <Filter
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <select
                  value={activityFilter}
                  onChange={(e) =>
                    setActivityFilter(e.target.value)
                  }
                  className="w-full appearance-none rounded-lg border border-gray-300 py-2 pl-9 pr-8 text-sm outline-none focus:border-blue-500"
                >
                  <option value="All">All Categories</option>
                  <option value="Product">Product</option>
                  <option value="Order">Order</option>
                  <option value="Coupon">Coupon</option>
                  <option value="Customer">Customer</option>
                  <option value="Inventory">Inventory</option>
                </select>
              </div>
            </div>
          </div>

          {/* Activity Table */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] text-left text-sm">

              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-5 py-4 font-semibold">
                    Administrator
                  </th>

                  <th className="px-5 py-4 font-semibold">
                    Action
                  </th>

                  <th className="px-5 py-4 font-semibold">
                    Category
                  </th>

                  <th className="px-5 py-4 font-semibold">
                    Date & Time
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">

                {filteredActivities.length > 0 ? (
                  filteredActivities.map((activity) => (
                    <tr
                      key={activity.id}
                      className="transition hover:bg-gray-50"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">

                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-600">
                            {activity.admin.charAt(0)}
                          </div>

                          <span className="font-medium text-gray-800">
                            {activity.admin}
                          </span>
                        </div>
                      </td>

                      <td className="px-5 py-4 text-gray-700">
                        {activity.action}
                      </td>

                      <td className="px-5 py-4">
                        <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600">
                          {activity.category}
                        </span>
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 text-gray-500">
                        {activity.date}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={4}
                      className="px-5 py-12 text-center text-gray-500"
                    >
                      No activity records found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="border-t border-gray-100 px-5 py-4 text-xs text-gray-500">
            Showing {filteredActivities.length} of {activities.length} activity records
          </div>
        </div>
      </div>

      {/* Clear All Confirmation Modal */}
      {showClearConfirmation && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">

          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">

            <div className="mb-4 flex items-center justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-red-100 text-red-600">
                <Trash2 size={22} />
              </div>

              <button
                onClick={() => setShowClearConfirmation(false)}
                className="rounded-lg p-2 text-gray-400 hover:bg-gray-100"
                aria-label="Close confirmation"
              >
                <X size={20} />
              </button>
            </div>

            <h2 className="text-lg font-bold text-gray-900">
              Clear all notifications?
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              This will permanently remove all {notifications.length} notifications
              from this browser's local storage.
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setShowClearConfirmation(false)}
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                onClick={clearAllNotifications}
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
              >
                Clear All
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
