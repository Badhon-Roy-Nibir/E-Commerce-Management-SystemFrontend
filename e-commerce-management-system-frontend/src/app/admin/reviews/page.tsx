
"use client";

import { useMemo, useState } from "react";
import {
  Star,
  Search,
  CheckCircle,
  XCircle,
  Trash2,
  MessageSquare,
  Filter,
  Eye,
  X,
} from "lucide-react";

type ReviewStatus = "Pending" | "Approved" | "Rejected";

interface Review {
  id: number;
  customerName: string;
  customerEmail: string;
  productName: string;
  rating: number;
  comment: string;
  date: string;
  status: ReviewStatus;
}

const initialReviews: Review[] = [
  {
    id: 1,
    customerName: "Rahim Ahmed",
    customerEmail: "rahim@example.com",
    productName: "Wireless Headphones",
    rating: 5,
    comment:
      "Excellent sound quality and very comfortable. The battery backup is also impressive.",
    date: "2026-12-28",
    status: "Approved",
  },
  {
    id: 2,
    customerName: "Nusrat Jahan",
    customerEmail: "nusrat@example.com",
    productName: "Smart Watch",
    rating: 4,
    comment:
      "Good product with useful features. Delivery was quick, but the strap could be better.",
    date: "2026-12-27",
    status: "Pending",
  },
  {
    id: 3,
    customerName: "Tanvir Hasan",
    customerEmail: "tanvir@example.com",
    productName: "Running Shoes",
    rating: 3,
    comment:
      "Average quality. The shoes look good but are slightly uncomfortable.",
    date: "2026-12-26",
    status: "Pending",
  },
  {
    id: 4,
    customerName: "Sadia Islam",
    customerEmail: "sadia@example.com",
    productName: "Men's T-Shirt",
    rating: 5,
    comment:
      "Amazing fabric quality and perfect fitting. Highly recommended.",
    date: "2026-12-25",
    status: "Approved",
  },
  {
    id: 5,
    customerName: "Arif Hossain",
    customerEmail: "arif@example.com",
    productName: "Travel Backpack",
    rating: 2,
    comment:
      "The bag was smaller than expected. Not satisfied with the purchase.",
    date: "2026-12-24",
    status: "Rejected",
  },
  {
    id: 6,
    customerName: "Mim Akter",
    customerEmail: "mim@example.com",
    productName: "Wireless Headphones",
    rating: 4,
    comment:
      "Nice headphones with clear audio. Overall, a good purchase.",
    date: "2026-12-23",
    status: "Pending",
  },
];

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>(initialReviews);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selectedReview, setSelectedReview] = useState<Review | null>(
    null
  );

  const [message, setMessage] = useState("");

  const pendingCount = reviews.filter(
    (review) => review.status === "Pending"
  ).length;

  const approvedCount = reviews.filter(
    (review) => review.status === "Approved"
  ).length;

  const averageRating =
    reviews.length > 0
      ? reviews.reduce((sum, review) => sum + review.rating, 0) /
        reviews.length
      : 0;

  const filteredReviews = useMemo(() => {
    return reviews.filter((review) => {
      const matchesSearch =
        review.customerName.toLowerCase().includes(search.toLowerCase()) ||
        review.customerEmail.toLowerCase().includes(search.toLowerCase()) ||
        review.productName.toLowerCase().includes(search.toLowerCase());

      const matchesFilter =
        filter === "All" || review.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [reviews, search, filter]);

  const updateStatus = (id: number, status: ReviewStatus) => {
    setReviews((previous) =>
      previous.map((review) =>
        review.id === id ? { ...review, status } : review
      )
    );

    setSelectedReview(null);
    setMessage(`Review ${status.toLowerCase()} successfully.`);
  };

  const deleteReview = (id: number) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this review?"
    );

    if (!confirmed) return;

    setReviews((previous) =>
      previous.filter((review) => review.id !== id)
    );

    setSelectedReview(null);
    setMessage("Review deleted successfully.");
  };

  const renderStars = (rating: number) => (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          className={`h-4 w-4 ${
            index < rating
              ? "fill-yellow-400 text-yellow-400"
              : "text-gray-300"
          }`}
        />
      ))}
    </div>
  );

  const statusStyles: Record<ReviewStatus, string> = {
    Pending: "bg-yellow-100 text-yellow-700",
    Approved: "bg-green-100 text-green-700",
    Rejected: "bg-red-100 text-red-700",
  };

  return (
    <div className="min-h-full bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">

        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-yellow-100 p-3">
              <Star className="h-7 w-7 fill-yellow-500 text-yellow-500" />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Reviews & Ratings
              </h1>
              <p className="mt-1 text-sm text-gray-500">
                Manage customer feedback and product ratings.
              </p>
            </div>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Total Reviews</p>
            <h2 className="mt-2 text-3xl font-bold text-gray-900">
              {reviews.length}
            </h2>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Pending Reviews</p>
            <h2 className="mt-2 text-3xl font-bold text-yellow-600">
              {pendingCount}
            </h2>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Approved Reviews</p>
            <h2 className="mt-2 text-3xl font-bold text-green-600">
              {approvedCount}
            </h2>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Average Rating</p>
            <div className="mt-2 flex items-center gap-2">
              <h2 className="text-3xl font-bold text-gray-900">
                {averageRating.toFixed(1)}
              </h2>
              <Star className="h-6 w-6 fill-yellow-400 text-yellow-400" />
            </div>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex flex-col gap-4 md:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search customer or product..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-4 text-sm outline-none focus:border-indigo-500"
              />
            </div>

            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-gray-400" />
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500"
              >
                <option value="All">All Reviews</option>
                <option value="Pending">Pending</option>
                <option value="Approved">Approved</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>
          </div>
        </div>

        {/* Feedback Message */}
        {message && (
          <div className="flex items-center justify-between rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
            {message}
            <button onClick={() => setMessage("")}>
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* Reviews Table */}
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-100 p-5">
            <h2 className="font-semibold text-gray-900">
              Customer Reviews
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              {filteredReviews.length} review(s) found
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  <th className="px-5 py-4 font-semibold">Customer</th>
                  <th className="px-5 py-4 font-semibold">Product</th>
                  <th className="px-5 py-4 font-semibold">Rating</th>
                  <th className="px-5 py-4 font-semibold">Date</th>
                  <th className="px-5 py-4 font-semibold">Status</th>
                  <th className="px-5 py-4 text-right font-semibold">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredReviews.length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-5 py-12 text-center text-gray-500"
                    >
                      <MessageSquare className="mx-auto mb-2 h-8 w-8 text-gray-300" />
                      No reviews found.
                    </td>
                  </tr>
                ) : (
                  filteredReviews.map((review) => (
                    <tr key={review.id} className="hover:bg-gray-50">
                      <td className="px-5 py-4">
                        <p className="font-medium text-gray-900">
                          {review.customerName}
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          {review.customerEmail}
                        </p>
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 text-gray-700">
                        {review.productName}
                      </td>

                      <td className="px-5 py-4">
                        {renderStars(review.rating)}
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 text-gray-600">
                        {review.date}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyles[review.status]}`}
                        >
                          {review.status}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => setSelectedReview(review)}
                            title="View review"
                            className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                          >
                            <Eye className="h-4 w-4" />
                          </button>

                          {review.status !== "Approved" && (
                            <button
                              onClick={() =>
                                updateStatus(review.id, "Approved")
                              }
                              title="Approve review"
                              className="rounded-lg p-2 text-green-600 hover:bg-green-50"
                            >
                              <CheckCircle className="h-4 w-4" />
                            </button>
                          )}

                          {review.status !== "Rejected" && (
                            <button
                              onClick={() =>
                                updateStatus(review.id, "Rejected")
                              }
                              title="Reject review"
                              className="rounded-lg p-2 text-orange-600 hover:bg-orange-50"
                            >
                              <XCircle className="h-4 w-4" />
                            </button>
                          )}

                          <button
                            onClick={() => deleteReview(review.id)}
                            title="Delete review"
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

        {/* Review Details Modal */}
        {selectedReview && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl">
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-lg font-bold text-gray-900">
                  Review Details
                </h2>

                <button
                  onClick={() => setSelectedReview(null)}
                  className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-xs font-medium uppercase text-gray-400">
                    Customer
                  </p>
                  <p className="mt-1 font-semibold text-gray-900">
                    {selectedReview.customerName}
                  </p>
                  <p className="text-sm text-gray-500">
                    {selectedReview.customerEmail}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium uppercase text-gray-400">
                    Product
                  </p>
                  <p className="mt-1 font-medium text-gray-900">
                    {selectedReview.productName}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium uppercase text-gray-400">
                    Rating
                  </p>
                  <div className="mt-1">
                    {renderStars(selectedReview.rating)}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-medium uppercase text-gray-400">
                    Review
                  </p>
                  <p className="mt-2 rounded-lg bg-gray-50 p-4 text-sm leading-6 text-gray-700">
                    {selectedReview.comment}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium uppercase text-gray-400">
                    Status
                  </p>
                  <span
                    className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-medium ${statusStyles[selectedReview.status]}`}
                  >
                    {selectedReview.status}
                  </span>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap justify-end gap-3">
                {selectedReview.status !== "Approved" && (
                  <button
                    onClick={() =>
                      updateStatus(selectedReview.id, "Approved")
                    }
                    className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700"
                  >
                    Approve
                  </button>
                )}

                {selectedReview.status !== "Rejected" && (
                  <button
                    onClick={() =>
                      updateStatus(selectedReview.id, "Rejected")
                    }
                    className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
                  >
                    Reject
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
