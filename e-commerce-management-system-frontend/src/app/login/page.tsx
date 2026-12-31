
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";
import axios from "axios";
import { loginUser } from "@/services/authService";

export default function LoginPage() {
    const router = useRouter();

    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);
    const [loading, setLoading] = useState(false);
    const [validating, setValidating] = useState(false);

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const [token, setToken] = useState("");
    const [errorMsg, setErrorMsg] = useState("");

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        setErrorMsg("");
        setLoading(true);

        try {
            const response = await loginUser({
                email: formData.email.trim(),
                password: formData.password,
            });

            if (
                typeof response !== "string" || response.split(".").length !== 3
            ) {
                setErrorMsg(
                    typeof response === "string"
                        ? response
                        : "Invalid login response."
                );
                return;
            }

            localStorage.removeItem("access_token");
            sessionStorage.removeItem("access_token");

            if (rememberMe) {
                localStorage.setItem("access_token", response);
            } else {
                sessionStorage.setItem("access_token", response);
            }

            setToken(response);
        } catch (error: unknown) {
            if (axios.isAxiosError(error)) {
                setErrorMsg(
                    error.response?.data?.message ||
                    "Login failed. Please check your credentials."
                );
            } else {
                setErrorMsg("Something went wrong. Please try again.");
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (!token) return;

        let cancelled = false;

        const validateToken = async () => {
            setValidating(true);
            setErrorMsg("");

            try {
                const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/auth/me`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                if (cancelled) return;

                const role = response.data?.role?.name ??
                    response.data?.role ??
                    "";

                if (role.toLowerCase() === "admin") {
                    router.push("/admin");
                } else {
                    router.push("/");
                }
            } catch (error: unknown) {
                if (cancelled) return;

                localStorage.removeItem("access_token");
                sessionStorage.removeItem("access_token");
                setToken("");

                if (axios.isAxiosError(error)) {
                    setErrorMsg(
                        error.response?.data?.message ||
                        "Token validation failed. Please log in again."
                    );
                } else {
                    setErrorMsg("Unable to validate your login.");
                }
            } finally {
                if (!cancelled) {
                    setValidating(false);
                }
            }
        };

        validateToken();

        return () => {
            cancelled = true;
        };
    }, [token, router]);

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-10">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">

                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">
                        Welcome Back
                    </h1>
                    <p className="text-gray-500 mt-2">
                        Sign in to your account
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">

                    <div>
                        <label className="block text-sm font-medium mb-2">
                            Email Address
                        </label>

                        <div className="relative">
                            <Mail className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />

                            <input
                                type="email"
                                required
                                value={formData.email}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        email: e.target.value,
                                    })
                                }
                                placeholder="Enter your email"
                                className="w-full border rounded-lg py-3 pl-11 pr-4 outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-2">
                            Password
                        </label>

                        <div className="relative">
                            <LockKeyhole className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />

                            <input
                                type={showPassword ? "text" : "password"}
                                required
                                value={formData.password}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        password: e.target.value,
                                    })
                                }
                                placeholder="Enter your password"
                                className="w-full border rounded-lg py-3 pl-11 pr-12 outline-none focus:ring-2 focus:ring-blue-500"
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-3.5 text-gray-500"
                            >
                                {showPassword ? (
                                    <EyeOff size={20} />
                                ) : (
                                    <Eye size={20} />
                                )}
                            </button>
                        </div>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                        <label className="flex items-center gap-2">
                            <input
                                type="checkbox"
                                checked={rememberMe}
                                onChange={(e) =>
                                    setRememberMe(e.target.checked)
                                }
                            />
                            Remember me
                        </label>

                        <Link
                            href="/forgot-password"
                            className="text-blue-600 hover:underline"
                        >
                            Forgot password?
                        </Link>
                    </div>

                    {errorMsg && (
                        <p className="text-sm text-red-600 bg-red-50 p-3 rounded-lg">
                            {errorMsg}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loading || validating}
                        className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50"
                    >
                        {loading
                            ? "Signing in..."
                            : validating
                            ? "Validating account..."
                            : "Sign In"}
                    </button>

                </form>

                <p className="text-center text-sm text-gray-600 mt-6">
                    Don't have an account?{" "}
                    <Link
                        href="/register"
                        className="text-blue-600 font-semibold hover:underline"
                    >
                        Create Account
                    </Link>
                </p>

                <div className="text-center mt-5">
                    <Link
                        href="/"
                        className="text-sm text-gray-500 hover:text-blue-600"
                    >
                        Back to Home
                    </Link>
                </div>
            </div>
        </div>
    );
}
