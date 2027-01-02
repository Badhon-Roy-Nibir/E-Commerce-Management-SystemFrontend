
"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";

import {
  ArrowLeft,
  MapPin,
  CreditCard,
  Truck,
  ShoppingBag,
  CheckCircle,
  Loader2,
  AlertCircle,
  PackageCheck,
} from "lucide-react";

import api from "@/lib/axios";

interface Address {
  addressId: number;
  city: string;
  country: string;
  phone: string;
  line1: string;
  isDefault: boolean;
}

interface CartItem {
  cartItemId: number;
  quantity: number;
  product: {
    productId: number;
    name: string;
    price: number | string;
    imageUrl?: string;
    stockQuantity: number;
  };
}

type PaymentMethod = "cod" | "card" | "mobile";

export default function CheckoutPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [addresses, setAddresses] = useState<Address[]>([]);

  const [selectedAddressId, setSelectedAddressId] =
    useState<number | null>(null);

  const [paymentMethod, setPaymentMethod] =
    useState<PaymentMethod>("cod");

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // Order confirmation states
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [placedOrderId, setPlacedOrderId] = useState<number | null>(null);
  const [placedOrderTotal, setPlacedOrderTotal] = useState<number>(0);

  // Load cart items and saved addresses.
  useEffect(() => {
    const loadCheckoutData = async () => {
      try {
        setLoading(true);
        setError("");

        const [cartResponse, addressResponse] = await Promise.all([
          api.get("/cart-items/my-cart"),
          api.get("/address/my-addresses"),
        ]);

        const cartData = Array.isArray(cartResponse.data)
          ? cartResponse.data
          : cartResponse.data?.data ?? [];

        const addressData = Array.isArray(addressResponse.data)
          ? addressResponse.data
          : addressResponse.data?.data ?? [];

        setCartItems(cartData);
        setAddresses(addressData);

        const defaultAddress = addressData.find(
          (address: Address) => address.isDefault
        );

        if (defaultAddress) {
          setSelectedAddressId(defaultAddress.addressId);
        } else if (addressData.length > 0) {
          setSelectedAddressId(addressData[0].addressId);
        }
      } catch (err: any) {
        console.error(
          "Checkout loading error:",
          err.response?.data || err
        );

        setError(
          err.response?.data?.message ||
            "Failed to load checkout information. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    loadCheckoutData();
  }, []);

  // Calculate order prices.
  const subtotal = cartItems.reduce(
    (sum, item) =>
      sum + Number(item.product.price) * item.quantity,
    0
  );

  const shippingFee = cartItems.length > 0 ? 100 : 0;
  const discount = 0;
  const total = subtotal + shippingFee - discount;

  // Find selected address.
  const selectedAddress = addresses.find(
    (address) => address.addressId === selectedAddressId
  );

  // Payment method labels.
  const paymentMethodLabel: Record<PaymentMethod, string> = {
    cod: "Cash on Delivery",
    card: "Credit / Debit Card",
    mobile: "Mobile Banking",
  };

  // Clear cart after successful order creation.
  const clearCustomerCart = async () => {
    try {
      await api.delete("/cart-items/clear");

      window.dispatchEvent(new Event("cartUpdated"));

      setCartItems([]);
    } catch (cartError: any) {
      console.error("Cart clearing failed:", {
        status: cartError.response?.status,
        response: cartError.response?.data,
        message: cartError.message,
      });

      setSuccessMessage(
        "Your order was created, but your cart could not be cleared. Please clear it manually."
      );
    }
  };

  // Place order and process payment.
  const handleSubmit = async (
    e: FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setError("");
    setSuccessMessage("");

    if (cartItems.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    if (!selectedAddressId || !selectedAddress) {
      setError("Please select a shipping address.");
      return;
    }

    try {
      setSubmitting(true);

      const finalOrderTotal = total;

      // Format selected delivery address.
      const deliveryAddress = [
        selectedAddress.line1,
        selectedAddress.city,
        selectedAddress.country,
        `Phone: ${selectedAddress.phone}`,
      ]
        .filter(Boolean)
        .join(", ");

      // Prepare order items.
      const orderItems = cartItems.map((item) => ({
        productId: item.product.productId,
        quantity: item.quantity,
      }));

      // Prepare order request.
      const orderData = {
        shippingFee,
        discount,
        address: deliveryAddress,
        paymentMethod,
        orderItems,
      };

      console.log("Submitting order:", orderData);

      // STEP 1: Create order in backend.
      const response = await api.post("/orders", orderData);

      console.log("Order response:", response.data);

      const responseBody = response.data;

      // Extract order from nested response.
      const createdOrder =
        responseBody?.data?.data ??
        responseBody?.data ??
        responseBody;

      const orderId =
        createdOrder?.orderId ??
        createdOrder?.data?.orderId ??
        responseBody?.orderId;

      // Extract bill from order response.
      const billId =
        responseBody?.bill?.billId ??
        createdOrder?.bill?.billId;

      if (!orderId) {
        console.error("Unexpected order response:", responseBody);

        throw new Error(
          "Order ID was not returned. Please check your order history before trying again."
        );
      }

      // Calculate actual backend total.
      const backendTotal = Number(
        createdOrder?.Total ??
          createdOrder?.total ??
          createdOrder?.subTotal
      );

      const confirmedTotal =
        Number.isFinite(backendTotal) && backendTotal > 0
          ? backendTotal
          : finalOrderTotal;

      // Save order confirmation information.
      setPlacedOrderId(Number(orderId));
      setPlacedOrderTotal(confirmedTotal);

      // STEP 2: Clear cart because order has been created.
      await clearCustomerCart();

      // STEP 3: Cash on Delivery.
      if (paymentMethod === "cod") {
        setOrderPlaced(true);
        setSuccessMessage(
          "Your Cash on Delivery order has been created successfully."
        );
        return;
      }

      // STEP 4: Online payments require a bill.
      if (!billId) {
        setOrderPlaced(true);

        setSuccessMessage(
          "Your order was created, but the bill ID was not returned. Please contact support before attempting another payment."
        );

        return;
      }

      // STEP 5: Initiate SSLCommerz payment session.
      try {
        const paymentResponse = await api.post(
          "/payment/sslcommerz/initiate",
          {
            billId: Number(billId),
          }
        );

        console.log(
          "SSLCommerz initiation response:",
          paymentResponse.data
        );

        const gatewayUrl =
          paymentResponse.data?.gatewayUrl ??
          paymentResponse.data?.data?.gatewayUrl;

        if (!gatewayUrl) {
          throw new Error(
            "SSLCommerz did not return a payment gateway URL."
          );
        }

        // Validate the returned URL before redirecting.
        const parsedGatewayUrl = new URL(gatewayUrl);

        const allowedGatewayHosts = [
          "sandbox.sslcommerz.com",
          "securepay.sslcommerz.com",
        ];

        if (!allowedGatewayHosts.includes(parsedGatewayUrl.hostname)) {
          throw new Error("Invalid SSLCommerz gateway URL.");
        }

        if (parsedGatewayUrl.protocol !== "https:") {
          throw new Error("The payment gateway must use HTTPS.");
        }

        // STEP 6: Redirect customer to SSLCommerz.
        window.location.assign(parsedGatewayUrl.toString());

        return;
      } catch (paymentError: any) {
        console.error(
          "SSLCommerz initiation failed:",
          paymentError.response?.data || paymentError
        );

        // The order already exists. Do not create another order
        // just because payment session creation failed.
        setOrderPlaced(true);

        setSuccessMessage(
          "Your order was created, but the payment session could not be started. Your payment is still pending. Please contact support before attempting another payment."
        );

        return;
      }
    } catch (paymentError: any) {
  console.error(
    "SSLCommerz initiation failed:",
    paymentError.response?.data || paymentError
  );

  setOrderPlaced(true);

  setSuccessMessage(
    "Your order was created, but the payment session could not be started. Your payment is still pending. Please contact support before attempting another payment."
  );

  return;
}finally {
      setSubmitting(false);
    }
  };

  // Loading screen.
  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex items-center gap-3 text-gray-600">
          <Loader2 className="animate-spin" size={22} />
          Loading checkout information...
        </div>
      </main>
    );
  }

  // Order confirmation screen.
  if (orderPlaced) {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-10">
        <div className="max-w-lg w-full bg-white rounded-2xl shadow-sm p-8 text-center">

          <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={42} className="text-green-600" />
          </div>

          <h1 className="text-3xl font-bold text-gray-900">
            Order Created Successfully!
          </h1>

          <p className="text-gray-500 mt-3">
            Thank you for shopping with us. Your order has been submitted.
          </p>

          {placedOrderId !== null && (
            <div className="bg-gray-50 rounded-lg p-4 mt-6">
              <p className="text-sm text-gray-500">
                Your Order ID
              </p>

              <p className="text-2xl font-bold text-gray-900 mt-1">
                #{placedOrderId}
              </p>
            </div>
          )}

          <div className="text-left border rounded-lg p-4 mt-5 space-y-3">

            <div className="flex justify-between gap-4">
              <span className="text-gray-500 text-sm">
                Payment Method
              </span>

              <span className="font-medium text-sm">
                {paymentMethodLabel[paymentMethod]}
              </span>
            </div>

            <div className="flex justify-between gap-4">
              <span className="text-gray-500 text-sm">
                Order Total
              </span>

              <span className="font-bold">
                ৳{placedOrderTotal.toLocaleString("en-BD")}
              </span>
            </div>

            <div className="flex justify-between gap-4">
              <span className="text-gray-500 text-sm">
                Payment Status
              </span>

              <span className="text-yellow-700 bg-yellow-50 px-2 py-1 rounded text-xs font-semibold">
                {paymentMethod === "cod"
                  ? "Pending - Cash on Delivery"
                  : "Pending - Payment Required"}
              </span>
            </div>

          </div>

          {successMessage && (
            <div className="mt-4 text-sm text-yellow-700 bg-yellow-50 border border-yellow-200 rounded-lg p-3">
              {successMessage}
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-3 mt-8">

            <Link
              href="/products"
              className="flex-1 bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition"
            >
              Continue Shopping
            </Link>

            <Link
              href="/"
              className="flex-1 border border-gray-300 py-3 rounded-lg font-semibold hover:bg-gray-50 transition"
            >
              Back to Home
            </Link>

          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-7xl mx-auto px-4">

        {/* Back to Cart */}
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

        {/* Error Message */}
        {error && (
          <div className="mb-6 flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
            <AlertCircle size={20} className="shrink-0 mt-0.5" />
            <p className="text-sm">{error}</p>
          </div>
        )}

        {successMessage && (
          <div className="mb-6 flex items-center gap-3 rounded-lg border border-yellow-200 bg-yellow-50 p-4 text-yellow-700">
            <AlertCircle size={20} />
            <p className="text-sm">{successMessage}</p>
          </div>
        )}

        {cartItems.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm p-10 text-center">

            <ShoppingBag
              size={48}
              className="mx-auto text-gray-400 mb-4"
            />

            <h2 className="text-xl font-semibold text-gray-900">
              Your cart is empty
            </h2>

            <p className="text-gray-500 mt-2">
              Add some products before proceeding to checkout.
            </p>

            <Link
              href="/products"
              className="inline-block mt-6 bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800"
            >
              Continue Shopping
            </Link>

          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

              {/* Left Side */}
              <div className="lg:col-span-2 space-y-8">

                {/* Shipping Address */}
                <section className="bg-white p-6 rounded-xl shadow-sm">

                  <div className="flex items-center gap-3 mb-6">
                    <MapPin className="text-gray-800" size={24} />

                    <h2 className="text-xl font-semibold">
                      Shipping Address
                    </h2>
                  </div>

                  {addresses.length === 0 ? (
                    <div className="border border-dashed border-gray-300 rounded-lg p-6 text-center">

                      <MapPin
                        size={32}
                        className="mx-auto text-gray-400 mb-3"
                      />

                      <p className="font-medium text-gray-800">
                        No saved address found
                      </p>

                      <p className="text-sm text-gray-500 mt-2">
                        Please add a delivery address before placing your order.
                      </p>

                      <Link
                        href="/profile/addresses"
                        className="inline-block mt-4 bg-black text-white px-5 py-2 rounded-lg hover:bg-gray-800"
                      >
                        Add Address
                      </Link>

                    </div>
                  ) : (
                    <div className="space-y-4">

                      {addresses.map((address) => (
                        <label
                          key={address.addressId}
                          className={`block border rounded-lg p-4 cursor-pointer transition ${
                            selectedAddressId === address.addressId
                              ? "border-black bg-gray-50"
                              : "border-gray-200 hover:border-gray-400"
                          }`}
                        >
                          <div className="flex items-start gap-3">

                            <input
                              type="radio"
                              name="savedAddress"
                              value={address.addressId}
                              checked={
                                selectedAddressId === address.addressId
                              }
                              onChange={() =>
                                setSelectedAddressId(address.addressId)
                              }
                              className="mt-1 accent-black"
                            />

                            <div className="flex-1">

                              <div className="flex items-center gap-2 flex-wrap">
                                <p className="font-semibold text-gray-900">
                                  {address.city}
                                </p>

                                {address.isDefault && (
                                  <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                                    Default Address
                                  </span>
                                )}
                              </div>

                              <p className="text-sm text-gray-600 mt-2">
                                {address.line1}
                              </p>

                              <p className="text-sm text-gray-600">
                                {address.city}, {address.country}
                              </p>

                              <p className="text-sm text-gray-600 mt-1">
                                Phone: {address.phone}
                              </p>

                            </div>
                          </div>
                        </label>
                      ))}

                    </div>
                  )}

                  {addresses.length > 0 && (
                    <Link
                      href="/addresses"
                      className="inline-block mt-5 text-sm font-semibold text-gray-700 hover:text-black underline"
                    >
                      Manage saved addresses
                    </Link>
                  )}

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

                    {/* Cash on Delivery */}
                    <label
                      className={`flex items-center gap-3 border rounded-lg p-4 cursor-pointer transition ${
                        paymentMethod === "cod"
                          ? "border-black bg-gray-50"
                          : "border-gray-200 hover:border-gray-400"
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value="cod"
                        checked={paymentMethod === "cod"}
                        onChange={() => setPaymentMethod("cod")}
                        className="accent-black"
                      />

                      <Truck size={22} />

                      <div>
                        <p className="font-medium">
                          Cash on Delivery
                        </p>

                        <p className="text-sm text-gray-500">
                          Pay when your order arrives.
                        </p>
                      </div>
                    </label>

                    {/* Card */}
                    <label
                      className={`flex items-center gap-3 border rounded-lg p-4 cursor-pointer transition ${
                        paymentMethod === "card"
                          ? "border-black bg-gray-50"
                          : "border-gray-200 hover:border-gray-400"
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value="card"
                        checked={paymentMethod === "card"}
                        onChange={() => setPaymentMethod("card")}
                        className="accent-black"
                      />

                      <CreditCard size={22} />

                      <div>
                        <p className="font-medium">
                          Credit / Debit Card
                        </p>

                        <p className="text-sm text-gray-500">
                          Pay securely through SSLCommerz.
                        </p>
                      </div>
                    </label>

                    {/* Mobile Banking */}
                    <label
                      className={`flex items-center gap-3 border rounded-lg p-4 cursor-pointer transition ${
                        paymentMethod === "mobile"
                          ? "border-black bg-gray-50"
                          : "border-gray-200 hover:border-gray-400"
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value="mobile"
                        checked={paymentMethod === "mobile"}
                        onChange={() => setPaymentMethod("mobile")}
                        className="accent-black"
                      />

                      <ShoppingBag size={22} />

                      <div>
                        <p className="font-medium">
                          Mobile Banking
                        </p>

                        <p className="text-sm text-gray-500">
                          bKash / Nagad / Rocket through SSLCommerz.
                        </p>
                      </div>
                    </label>

                  </div>

                  {paymentMethod !== "cod" && (
                    <div className="mt-4 rounded-lg bg-blue-50 border border-blue-200 p-4">
                      <p className="text-sm text-blue-800">
                        You will be redirected to the secure SSLCommerz
                        payment gateway after placing your order.
                      </p>
                    </div>
                  )}

                </section>
              </div>

              {/* Right Side: Order Summary */}
              <div>
                <section className="bg-white p-6 rounded-xl shadow-sm sticky top-6">

                  <h2 className="text-xl font-semibold mb-6">
                    Order Summary
                  </h2>

                  {/* Cart Items */}
                  <div className="space-y-5">

                    {cartItems.map((item) => (
                      <div
                        key={item.cartItemId}
                        className="flex gap-4"
                      >

                        <div className="relative w-16 h-16 bg-gray-100 rounded-lg overflow-hidden shrink-0">

                          {item.product.imageUrl ? (
                            <Image
                              src={item.product.imageUrl}
                              alt={item.product.name}
                              fill
                              className="object-cover"
                              unoptimized
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <ShoppingBag className="text-gray-400" />
                            </div>
                          )}

                        </div>

                        <div className="flex-1">

                          <h3 className="font-medium text-sm text-gray-900">
                            {item.product.name}
                          </h3>

                          <p className="text-sm text-gray-500">
                            Qty: {item.quantity}
                          </p>

                          <p className="font-semibold mt-1">
                            ৳{(
                              Number(item.product.price) * item.quantity
                            ).toLocaleString("en-BD")}
                          </p>

                        </div>
                      </div>
                    ))}

                  </div>

                  <hr className="my-6" />

                  {/* Price Breakdown */}
                  <div className="space-y-3 text-sm">

                    <div className="flex justify-between">
                      <span className="text-gray-500">Subtotal</span>
                      <span>
                        ৳{subtotal.toLocaleString("en-BD")}
                      </span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-gray-500">Shipping Fee</span>
                      <span>
                        ৳{shippingFee.toLocaleString("en-BD")}
                      </span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-gray-500">Discount</span>
                      <span>
                        -৳{discount.toLocaleString("en-BD")}
                      </span>
                    </div>

                  </div>

                  <hr className="my-6" />

                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span>
                      ৳{total.toLocaleString("en-BD")}
                    </span>
                  </div>

                  {/* Place Order */}
                  <button
                    type="submit"
                    disabled={
                      submitting ||
                      cartItems.length === 0 ||
                      selectedAddressId === null
                    }
                    className="w-full mt-6 bg-black text-white py-4 rounded-lg font-semibold hover:bg-gray-800 transition disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {submitting ? (
                      <>
                        <Loader2 size={20} className="animate-spin" />
                        {paymentMethod === "cod"
                          ? "Placing Order..."
                          : "Connecting to Payment..."}
                      </>
                    ) : (
                      <>
                        <PackageCheck size={20} />
                        {paymentMethod === "cod"
                          ? "Place Order"
                          : "Proceed to Payment"}
                      </>
                    )}
                  </button>

                  <p className="text-xs text-center text-gray-500 mt-4">
                    Your order information will be used for delivery.
                  </p>

                </section>
              </div>
            </div>
          </form>
        )}

      </div>
    </main>
  );
}
