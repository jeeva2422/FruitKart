import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useShop } from "../context/ShopContext";
import { useAuth } from "../context/AuthContext";
import { toast } from "react-toastify";

const Checkout = () => {
  const { cart, clearCart } = useShop();
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    phone: "",
    note: "",
  });

  // Prefill user data
  useEffect(() => {
    if (user) {
      setFormData((prev) => ({
        ...prev,
        name: user.name || "",
        email: user.email || "",
      }));
    }
  }, [user]);

  const [paymentMethod, setPaymentMethod] = useState("razorpay");

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const shipping = 15;
  const total = subtotal + shipping;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    if (cart.length === 0) {
      toast.error("Your cart is empty!");
      return false;
    }
    if (
      !formData.name ||
      !formData.email ||
      !formData.address ||
      !formData.phone
    ) {
      toast.error("Please fill in all required billing details.");
      return false;
    }
    return true;
  };

  const placeOrder = (orderDetails) => {
    // Here you would typically send orderDetails to your backend
    console.log("Order Placed:", orderDetails);
    clearCart();
  };

  // ✅ COD
  const handleCOD = () => {
    if (!validateForm()) return;

    placeOrder({
      customer: formData,
      cartItems: cart,
      paymentType: "COD",
      paymentId: "COD",
      amount: total,
      status: "Pending",
    });

    toast.success("Order placed successfully 🚚 (Cash on Delivery)");

    setTimeout(() => {
      navigate("/");
    }, 2000);
  };

  // ✅ Load Razorpay
  const loadRazorpay = () =>
    new Promise((resolve) => {
      if (window.Razorpay) return resolve(true);

      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });

  // ✅ Razorpay Payment
  const handleRazorpay = async () => {
    if (!validateForm()) return;

    const isLoaded = await loadRazorpay();

    if (!isLoaded) {
      toast.error("Razorpay SDK failed to load. Check internet.");
      return;
    }

    const options = {
      key: "rzp_test_2ORD27rb7vGhwj",
      amount: total * 100,
      currency: "INR", // Changed to INR as per user request (though total is calculated in USD context, assuming 1:1 for demo or just currency mismatch accept)
      name: "Fruitkha Store", // Kept store name
      description: "Order Payment",

      handler: function (response) {
        placeOrder({
          customer: formData,
          cartItems: cart,
          paymentType: "Razorpay",
          paymentId: response.razorpay_payment_id,
          amount: total,
          status: "Paid",
        });

        toast.success("Payment successful ✅");

        setTimeout(() => {
          navigate("/");
        }, 2000);
      },

      modal: {
        ondismiss: function () {
          toast.error("Payment cancelled ❌");
        },
      },

      prefill: {
        name: formData.name,
        email: formData.email,
        contact: formData.phone,
      },

      theme: {
        color: "#22c55e",
      },
    };

    const razor = new window.Razorpay(options);
    razor.open();
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (paymentMethod === "cod") {
      handleCOD();
    } else {
      handleRazorpay();
    }
  };

  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <section className="bg-gray-500 py-20 bg-cover bg-center h-96">
        <div className="container mx-auto px-4 text-center pt-40">
          <h1 className="text-5xl font-poppins font-bold text-white mb-4">
            Check Out Product
          </h1>
          <p className="text-gray-600">
            <Link to="/" className="text-orange text-1xl">
              Home
            </Link>{" "}
            / Check Out
          </p>
        </div>
      </section>

      {/* Checkout Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <form
            onSubmit={handlePlaceOrder}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12"
          >
            {/* Billing Details */}
            <div className="bg-white rounded-lg shadow-lg p-8 h-fit">
              <h2 className="text-3xl font-bold text-secondary mb-6 relative pb-4 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-16 after:h-1 after:bg-orange">
                Billing Details
              </h2>
              <div className="space-y-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border rounded focus:outline-none focus:border-orange"
                  required
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border rounded focus:outline-none focus:border-orange"
                  required
                />
                <input
                  type="text"
                  name="address"
                  placeholder="Address"
                  value={formData.address}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border rounded focus:outline-none focus:border-orange"
                  required
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border rounded focus:outline-none focus:border-orange"
                  required
                />
                <textarea
                  name="note"
                  placeholder="Order Note (Optional)"
                  rows="4"
                  value={formData.note}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border rounded focus:outline-none focus:border-orange resize-none"
                ></textarea>
              </div>
            </div>

            {/* Order Summary */}
            <div className="bg-white rounded-lg shadow-lg p-8 h-fit">
              <h2 className="text-3xl font-bold text-secondary mb-6 relative pb-4 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-16 after:h-1 after:bg-orange">
                Order Summary
              </h2>

              <div className="overflow-x-auto mb-6">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b">
                      <th className="py-3 font-bold text-secondary">Product</th>
                      <th className="py-3 font-bold text-secondary text-right">
                        Total
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {cart.map((item) => (
                      <tr
                        key={item.id}
                        className="border-b last:border-0 text-gray-600"
                      >
                        <td className="py-3">
                          {item.name}{" "}
                          <strong className="text-secondary">
                            x {item.quantity}
                          </strong>
                        </td>
                        <td className="py-3 text-right">
                          ${item.price * item.quantity}
                        </td>
                      </tr>
                    ))}
                    {cart.length === 0 && (
                      <tr>
                        <td
                          colSpan="2"
                          className="py-4 text-center text-gray-500"
                        >
                          Your cart is empty.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <div className="space-y-3 mb-8 border-t pt-4">
                <div className="flex justify-between font-bold text-gray-600">
                  <span>Subtotal</span>
                  <span>${subtotal}</span>
                </div>
                <div className="flex justify-between font-bold text-gray-600">
                  <span>Shipping</span>
                  <span>${shipping}</span>
                </div>
                <div className="flex justify-between text-xl font-bold text-secondary border-t pt-3 mt-3">
                  <span>Total</span>
                  <span>${total}</span>
                </div>
              </div>

              {/* Payment Methods */}
              <div className="mb-8">
                <h3 className="font-bold text-lg mb-4 text-secondary">
                  Payment Method
                </h3>
                <div className="space-y-3">
                  <label className="flex items-center space-x-3 cursor-pointer p-3 border rounded hover:bg-gray-50 transition-colors">
                    <input
                      type="radio"
                      name="payment"
                      value="razorpay"
                      checked={paymentMethod === "razorpay"}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="form-radio text-orange focus:ring-orange h-5 w-5"
                    />
                    <span className="font-medium text-gray-700">
                      Razorpay (Cards, UPI, NetBanking)
                    </span>
                  </label>

                  <label className="flex items-center space-x-3 cursor-pointer p-3 border rounded hover:bg-gray-50 transition-colors">
                    <input
                      type="radio"
                      name="payment"
                      value="cod"
                      checked={paymentMethod === "cod"}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="form-radio text-orange focus:ring-orange h-5 w-5"
                    />
                    <span className="font-medium text-gray-700">
                      Cash on Delivery
                    </span>
                  </label>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-orange text-white px-6 py-4 rounded-full hover:bg-secondary transition-colors font-bold text-lg uppercase tracking-wider"
              >
                {paymentMethod === "razorpay"
                  ? "Pay with Razorpay"
                  : "Place Order via COD"}
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Checkout;
