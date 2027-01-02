"use client"
import { useRouter } from "next/navigation";
import { useState } from "react";
import { registerUser } from "@/services/authService";
import axios from "axios";
import { Eye, EyeOff, LockKeyhole, Mail, User } from "lucide-react"
import Link  from 'next/link';

export default function RegisterPage(){
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,15}$/;
    if(!passwordRegex.test(formData.password)){
      setError(
        "Password must be 8-15 characters and contain uppercase, lowercase, number, and special character (@$!%*?&)."
      );
      return;
    }
    try{
      setLoading(true);

      const response = await registerUser({
        name: formData.name.trim(),
        email: formData.email.trim(),
        password: formData.password.trim(),
      });
      setSuccess(
        response?.message || "Account created successfully!"
      );

      setFormData({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
      });

    } catch (err: unknown) {
      console.error("Registration error:", err);

      if (axios.isAxiosError(err)) {
        const serverMessage = err.response?.data?.message;

        setError(
          Array.isArray(serverMessage)
            ? serverMessage.join(", ")
            : serverMessage ||
                "Registration failed. Please try again."
        );
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }

  }
  return(
    <main className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
      <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-sm border border-gray-100">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Create Account</h1>
          <p className="text-gray-500 mt-2">Join us and start shopping today.</p>

        </div>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium mb-2">
              Full Name
            </label>
            <div className="relative">
              <User size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">

              </User>
              <input type="text" required name="name" placeholder="Enter your full name" 
              value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="w-full border border-gray-300 rounded-lg pl-10 pr-4 py-3 outline-none focus:ring-2 focus:ring-black">
              </input>

            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Email Address

            </label>
            <div className="relative">
              <Mail size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">

              </Mail>
              <input type="email" required name="email" placeholder="Enter your email" 
              value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="w-full border border-gray-300 rounded-lg pl-10 pr-4 py-3 outline-none focus:ring-2 focus:ring-black">
              </input>

            </div>
          </div>
          <div>

            <label className="block text-sm font-medium mb-2">
              Password
            </label>

            <div className="relative">

              <LockKeyhole
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type={showPassword ? "text" : "password"}
                required
                minLength={8}
                maxLength={15}
                name="password"
                placeholder="Create a password"
                value={formData.password}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    password: e.target.value,
                  })
                }
                className="w-full border border-gray-300 rounded-lg pl-10 pr-12 py-3 outline-none focus:ring-2 focus:ring-black"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
              >
                {showPassword ? (
                  <EyeOff size={19} />
                ) : (
                  <Eye size={19} />
                )}
              </button>

            </div>

          </div>


          <div>

            <label className="block text-sm font-medium mb-2">
              Confirm Password
            </label>

            <div className="relative">

              <LockKeyhole
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type={showConfirmPassword ? "text" : "password"}
                required
                minLength={8}
                maxLength={15}
                name="confirmPassword"
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    confirmPassword: e.target.value,
                  })
                }
                className="w-full border border-gray-300 rounded-lg pl-10 pr-12 py-3 outline-none focus:ring-2 focus:ring-black"
              />

              <button
                type="button"
                onClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
              >
                {showConfirmPassword ? (
                  <EyeOff size={19} />
                ) : (
                  <Eye size={19} />
                )}
              </button>

            </div>

          </div>


          <div className="flex items-start gap-2 text-sm text-gray-600">

            <input
              type="checkbox"
              required
              className="mt-1 accent-black"
            />

            <label>
              I agree to the Terms and Conditions and Privacy Policy.
            </label>

          </div>


          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 text-sm p-3 rounded-lg">
              {error}
            </div>
          )}


          {success && (
            <div className="bg-green-50 border border-green-200 text-green-700 text-sm p-3 rounded-lg">
              {success}
              <p className="mt-2">
                You can now{" "}
                <Link
                  href="/login"
                  className="font-semibold underline"
                >
                  sign in
                </Link>.
              </p>
            </div>
          )}

          {/* Register Button */}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>
          <p className="text-center text-sm text-gray-500 mt-7">

          Already have an account?{" "}

          <Link
            href="/login"
            className="text-black font-semibold hover:underline"
          >
            Sign In
          </Link>

        </p>

        {/* Home Link */}

        <div className="text-center mt-6">

          <Link
            href="/"
            className="text-sm text-gray-500 hover:text-black"
          >
            Back to Home
          </Link>

        </div>

        </form>

      </div>

    </main>
  )

}