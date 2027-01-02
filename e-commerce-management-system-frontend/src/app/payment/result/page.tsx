
"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import {
  CheckCircle,
  XCircle,
  AlertCircle,
  ShoppingBag,
} from "lucide-react";

function PaymentResultContent() {
  const searchParams = useSearchParams();

  const status = searchParams.get("status");
  const paymentId = searchParams.get("paymentId");

  const isSuccess = status === "success";
  const isCancelled = status === "cancelled";

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-lg">

        {isSuccess ? (
          <>
            <CheckCircle className="mx-auto mb-4 h-20 w-20 text-green-500" />
            <h1 className="mb-3 text-2xl font-bold text-gray-900">
              Payment Successful!
            </h1>
            <p className="text-gray-600">
              Your payment has been processed.
            </p>
          </>
        ) : isCancelled ? (
          <>
            <AlertCircle className="mx-auto mb-4 h-20 w-20 text-yellow-500" />
            <h1 className="mb-3 text-2xl font-bold text-gray-900">
              Payment Cancelled
            </h1>
            <p className="text-gray-600">
              You cancelled the payment process.
            </p>
          </>
        ) : (
          <>
            <XCircle className="mx-auto mb-4 h-20 w-20 text-red-500" />
            <h1 className="mb-3 text-2xl font-bold text-gray-900">
              Payment Failed
            </h1>
            <p className="text-gray-600">
              Your payment could not be completed.
            </p>
          </>
        )}

        {paymentId && (
          <p className="mt-4 text-sm text-gray-500">
            Payment ID: #{paymentId}
          </p>
        )}

        <div className="mt-8 flex flex-col gap-3">
          <Link
            href="/products"
            className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
          >
            <ShoppingBag size={20} />
            Continue Shopping
          </Link>

          <Link
            href="/"
            className="rounded-lg border border-gray-300 px-6 py-3 font-semibold text-gray-700 hover:bg-gray-100"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}

export default function PaymentResultPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center">Loading payment result...</div>}>
      <PaymentResultContent />
    </Suspense>
  );
}
