
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  MapPin,
  CreditCard,
  Truck,
  ShoppingBag,
  CheckCircle,
} from "lucide-react";

const cartItems = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 2500,
    quantity: 1,
    image: "/products/headphones.jpg",
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 4500,
    quantity: 1,
    image: "/products/watch.jpg",
  },
];

export default function CheckoutPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
  });

  const [paymentMethod, setPaymentMethod] = useState("cod");

  const [orderPlaced, setOrderPlaced] = useState(false);

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const shippingFee = 100;
  const discount = 0;
  const total = subtotal + shippingFee - discount;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setOrderPlaced(true);
  };

  if (orderPlaced) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="bg-white p-10 rounded-2xl shadow-md text-center max-w-md w-full">
          <CheckCircle className="mx-auto text-green-500 mb-4" size={60} />

          <h1 className="text-2xl font-bold text-gray-900">
            Order Placed Successfully!
          </h1>

          <p className="text-gray-500 mt-3">
            Thank you for shopping with us.
          </p>

          <Link
            href="/"
            className="inline-block mt-6 bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800"
          >
            Continue Shopping
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-7xl mx-auto px-4">

        <Link
          href="/cart"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-black mb-8"
        >
          <ArrowLeft size={18} />
          Back to Cart
        </Link>

        <h1 className="text-3xl font-bold text-gray-900 mb-8">
          Checkout
        </h1>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* Shipping Address */}

            <div className="lg:col-span-2 space-y-8">

              <section className="bg-white p-6 rounded-xl shadow-sm">

                <div className="flex items-center gap-3 mb-6">
                  <MapPin className="text-gray-800" size={24} />
                  <h2 className="text-xl font-semibold">
                    Shipping Address
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                  {[
                    { label: "Full Name", name: "fullName", type: "text" },
                    { label: "Email Address", name: "email", type: "email" },
                    { label: "Phone Number", name: "phone", type: "tel" },
                    { label: "City", name: "city", type: "text" },
                    { label: "Postal Code", name: "postalCode", type: "text" },
                  ].map((field) => (
                    <div key={field.name}>
                      <label className="block text-sm font-medium mb-2">
                        {field.label}
                      </label>

                      <input
                        type={field.type}
                        name={field.name}
                        value={formData[field.name as keyof typeof formData]}
                        onChange={handleChange}
                        required
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-black"
                        placeholder={`Enter ${field.label.toLowerCase()}`}
                      />
                    </div>
                  ))}

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium mb-2">
                      Street Address
                    </label>

                    <input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      required
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-black"
                      placeholder="House, road, area"
                    />
                  </div>

                </div>
              </section>

              {/* Payment Method */}

              <section className="bg-white p-6 rounded-xl shadow-sm">

                <div className="flex items-center gap-3 mb-6">
                  <CreditCard size={24} />
                  <h2 className="text-xl font-semibold">
                    Payment Method
                  </h2>
                </div>

                <div className="space-y-4">

                  <label className="flex items-center gap-3 border rounded-lg p-4 cursor-pointer hover:border-black">
                    <input
                      type="radio"
                      name="payment"
                      value="cod"
                      checked={paymentMethod === "cod"}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <Truck size={22} />
                    <div>
                      <p className="font-medium">Cash on Delivery</p>
                      <p className="text-sm text-gray-500">
                        Pay when your order arrives.
                      </p>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 border rounded-lg p-4 cursor-pointer hover:border-black">
                    <input
                      type="radio"
                      name="payment"
                      value="card"
                      checked={paymentMethod === "card"}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <CreditCard size={22} />
                    <div>
                      <p className="font-medium">Credit / Debit Card</p>
                      <p className="text-sm text-gray-500">
                        Pay securely using your card.
                      </p>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 border rounded-lg p-4 cursor-pointer hover:border-black">
                    <input
                      type="radio"
                      name="payment"
                      value="mobile"
                      checked={paymentMethod === "mobile"}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <ShoppingBag size={22} />
                    <div>
                      <p className="font-medium">Mobile Banking</p>
                      <p className="text-sm text-gray-500">
                        bKash / Nagad / Rocket
                      </p>
                    </div>
                  </label>

                </div>
              </section>

            </div>

            {/* Order Summary */}

            <div>
              <section className="bg-white p-6 rounded-xl shadow-sm sticky top-6">

                <h2 className="text-xl font-semibold mb-6">
                  Order Summary
                </h2>

                <div className="space-y-5">

                  {cartItems.map((item) => (
                    <div key={item.id} className="flex gap-4">

                      <div className="relative w-16 h-16 bg-gray-100 rounded-lg overflow-hidden shrink-0">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover"
                          unoptimized
                        />
                      </div>

                      <div className="flex-1">
                        <h3 className="font-medium text-sm">
                          {item.name}
                        </h3>

                        <p className="text-sm text-gray-500">
                          Qty: {item.quantity}
                        </p>

                        <p className="font-semibold mt-1">
                          ৳{(item.price * item.quantity).toLocaleString()}
                        </p>
                      </div>

                    </div>
                  ))}

                </div>

                <hr className="my-6" />

                <div className="space-y-3 text-sm">

                  <div className="flex justify-between">
                    <span className="text-gray-500">Subtotal</span>
                    <span>৳{subtotal.toLocaleString()}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-gray-500">Shipping Fee</span>
                    <span>৳{shippingFee}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-gray-500">Discount</span>
                    <span>-৳{discount}</span>
                  </div>

                </div>

                <hr className="my-6" />

                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span>৳{total.toLocaleString()}</span>
                </div>

                <button
                  type="submit"
                  className="w-full mt-6 bg-black text-white py-4 rounded-lg font-semibold hover:bg-gray-800 transition"
                >
                  Place Order
                </button>

                <p className="text-xs text-center text-gray-500 mt-4">
                  Your order information will be used for delivery.
                </p>

              </section>
            </div>

          </div>
        </form>

      </div>
    </main>
  );
}
