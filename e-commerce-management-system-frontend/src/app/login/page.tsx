"use client"

import { Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";
import React, { useState } from "react"
import Link from "next/link";


export default function LoginPage(){
    const [showPassword, setShowPassword] = useState(false);

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) =>{
        e.preventDefault();

        console.log("Form Data: ", formData);

        alert("Login UI working Successfully");

    };

    return(
        <main className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
            <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-sm border border-gray-100">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">
                        Welcome Back!
                    </h1>
                    <p className="text-gray-500 mt-2">
                        Sign in to continue shopping.
                    </p>


                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="block text-sm font-medium mb-2">Email Address</label>
                        <div className="relative">
                            <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">

                            </Mail>
                            <input type="email" required placeholder="Enter your email" value={formData.email} onChange={(e) => 
                                setFormData({...formData, email: e.target.value})} 
                                className="w-full border border-gray-300 rounded-lg pl-10 pr-4 py-3 outline-none focus:ring-2 focus:ring-black">
                            </input>

                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-2">Password</label>
                        <div className="relative">
                            <LockKeyhole size={18} 
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">

                            </LockKeyhole>
                            <input type={showPassword ? "text" : "password"} required placeholder="Enter your password"
                            value={formData.password} onChange={(e)=> setFormData({...formData, password: e.target.value})} 
                            className="w-full border border-gray-300 rounded-lg pl-10 pr-12 py-3 outline-none focus:ring-2 focus:ring-black">
                            </input>

                            <button type="button" onClick={()=> setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">
                                {showPassword ? (<EyeOff size={19}></EyeOff>): (<Eye size={19}></Eye>)}
                            </button>

                        </div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                        <label className="flex items-center gap-2">
                            <input type="checkbox" className="accent-black"></input>
                            Remember me

                        </label>
                        <Link  href="/forgot-password" className="text-black font-medium hover:underline">Forgot Password?
                        </Link>
                       

                    </div>
                     <button type="submit" className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition">
                            Sign In
                    </button>

                </form>
                <p className="text-center text-sm text-gray-500 mt-7">
                    Don't have an account?{" "}
                    <Link href="/register" className="text-black font-semibold hover:underline">Create Account


                    </Link>

                </p>
                <div className="text-center mt-6">
                    <Link href="/" className="text-sm text-gray-500 hover:text-black">Back to Home
                    </Link>

                </div>

            </div>

        </main>
    )
}