
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Mail, LockKeyhole } from "lucide-react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    console.log("Password reset requested for:", email);

    setSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">

      <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-sm border border-gray-100">

        {/* Heading */}

        <div className="flex justify-center mb-6">
          <div className="bg-gray-100 p-4 rounded-full">
            <LockKeyhole size={30} className="text-gray-800" />
          </div>
        </div>

        <div className="text-center mb-8">

          <h1 className="text-3xl font-bold text-gray-900">
            Forgot Password?
          </h1>

          <p className="text-gray-500 mt-3">
            Don't worry! Enter your registered email address
            and we'll help you reset your password.
          </p>

        </div>

        {!submitted ? (

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Email */}

            <div>

              <label className="block text-sm font-medium mb-2">
                Email Address
              </label>

              <div className="relative">

                <Mail
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="email"
                  required
                  placeholder="Enter your registered email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg pl-10 pr-4 py-3 outline-none focus:ring-2 focus:ring-black"
                />

              </div>

            </div>

            {/* Submit Button */}

            <button
              type="submit"
              className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition"
            >
              Send Reset Link
            </button>

          </form>

        ) : (

          /* Success Message */

          <div className="text-center">

            <div className="bg-green-50 text-green-700 p-4 rounded-lg">

              <p className="font-semibold">
                Request Submitted!
              </p>

              <p className="text-sm mt-2">
                Your password reset request has been recorded.
                Check your email when password reset functionality
                is connected to the backend.
              </p>

            </div>

            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="text-sm text-gray-600 hover:text-black mt-5 underline"
            >
              Try another email
            </button>

          </div>

        )}

        {/* Back to Login */}

        <div className="text-center mt-7">

          <Link
            href="/login"
            className="inline-flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-black"
          >
            <ArrowLeft size={16} />
            Back to Login
          </Link>

        </div>

        {/* Back to Home */}

        <div className="text-center mt-5">

          <Link
            href="/"
            className="text-sm text-gray-500 hover:text-black"
          >
            Back to Home
          </Link>

        </div>

      </div>

    </main>
  );
}
