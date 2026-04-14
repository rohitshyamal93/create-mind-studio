import React, { useState, useEffect } from "react";
import { useSearchParams, Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { ShoppingCart, Tag, Truck, Shield, CheckCircle, CreditCard, Smartphone, Building, ArrowLeft, Loader } from "lucide-react";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const CheckoutPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const productId = searchParams.get("product");

  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [coupon, setCoupon] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);
  const [payMethod, setPayMethod] = useState("upi");
  const [loading, setLoading] = useState(false);
  const [orderDone, setOrderDone] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", phone: "", address: "" });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (productId) axios.get(`${API}/products/${productId}`).then(r => setProduct(r.data)).catch(() => {});
  }, [productId]);

  const base = product ? product.price * qty : 0;
  const gst = Math.round(base * 0.18);
  const shipping = base >= 500 ? 0 : 99;
  const discount = couponApplied ? Math.round(base * 0.10) : 0;
  const total = base + gst + shipping - discount;

  const applyCoupon = () => {
    if (coupon.trim().toUpperCase() === "MINDLAB10") { setCouponApplied(true); }
    else { alert("Invalid coupon code"); }
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.includes("@")) e.email = "Valid email required";
    if (form.phone.length < 10) e.phone = "Valid phone required";
    if (!form.address.trim()) e.address = "Address is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const placeOrder = async () => {
    if (!validate()) return;
    setLoading(true);
    try {
      const { data } = await axios.post(`${API}/orders`, {
        product_id: productId, quantity: qty,
        coupon_code: couponApplied ? "MINDLAB10" : null,
        shipping_name: form.name, shipping_email: form.email,
        shipping_phone: form.phone, shipping_address: form.address,
      });
      setOrderDone(data);
    } catch (e) {
      alert("Order failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  /* ── Order Success Screen ── */
  if (orderDone) return (
    <div className="min-h-screen bg-[#FDF9F1] pt-16 flex items-center justify-center">
      <div className="bg-white rounded-3xl border border-[#F5EDD8] p-12 max-w-md w-full text-center shadow-xl mx-4" data-testid="order-success-card">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle size={36} className="text-green-500" />
        </div>
        <h2 className="text-2xl font-black text-[#1A1A2E] mb-2">Order Confirmed!</h2>
        <p className="text-[#1A1A2E]/55 mb-2">
          Order ID:{" "}
          <span className="font-mono text-xs text-[#1A1A2E] bg-[#F5EDD8]/60 px-2 py-0.5 rounded">
            {orderDone.order_id.slice(0, 16)}...
          </span>
        </p>
        <p className="text-[#1A1A2E]/60 mb-6">Thank you for your order. We'll send a confirmation to your email shortly.</p>
        <div className="bg-[#FDF9F1] rounded-2xl p-4 mb-6 text-left border border-[#F5EDD8]">
          <div className="flex justify-between text-sm mb-1">
            <span className="text-[#1A1A2E]/55">Product</span>
            <span className="font-semibold text-[#1A1A2E]">{orderDone.product_title}</span>
          </div>
          <div className="flex justify-between text-sm mb-1">
            <span className="text-[#1A1A2E]/55">Quantity</span>
            <span className="font-semibold text-[#1A1A2E]">{orderDone.quantity}</span>
          </div>
          <div className="flex justify-between text-sm font-bold mt-2 pt-2 border-t border-[#F5EDD8]">
            <span className="text-[#1A1A2E]">Total Paid</span>
            <span className="text-[#F5B731]">₹{orderDone.total.toLocaleString()}</span>
          </div>
        </div>
        <div className="flex gap-3">
          <Link to="/" className="flex-1 text-center border border-[#F5EDD8] text-[#1A1A2E] py-3 rounded-full font-semibold hover:bg-[#FDF9F1] transition-all">
            Home
          </Link>
          <Link
            to="/store"
            className="flex-1 text-center bg-[#1A1A2E] text-white py-3 rounded-full font-bold hover:bg-[#F5B731] hover:text-[#1A1A2E] transition-all"
            data-testid="continue-shopping-btn"
          >
            Shop More
          </Link>
        </div>
      </div>
    </div>
  );

  /* ── Loading / No product ── */
  if (!product) return (
    <div className="min-h-screen bg-[#FDF9F1] pt-16 flex items-center justify-center">
      <div className="text-center">
        <div className="w-12 h-12 border-4 border-[#F5B731] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-[#1A1A2E]/55">{productId ? "Loading product..." : "No product selected"}</p>
        {!productId && <Link to="/store" className="text-[#F5B731] mt-2 block hover:underline font-semibold">Go to Store</Link>}
      </div>
    </div>
  );

  const payMethods = [
    { id: "upi",        label: "UPI / Wallet",         icon: Smartphone },
    { id: "card",       label: "Credit / Debit Card",  icon: CreditCard },
    { id: "netbanking", label: "Net Banking",           icon: Building   },
  ];

  const Input = ({ field, placeholder, type = "text" }) => (
    <div>
      <input
        type={type}
        placeholder={placeholder}
        value={form[field]}
        onChange={e => setForm(f => ({ ...f, [field]: e.target.value }))}
        className={`w-full px-4 py-3 text-sm border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#F5B731]/25 focus:border-[#F5B731] transition-all ${
          errors[field] ? "border-red-400 bg-red-50" : "border-[#F5EDD8] bg-white"
        }`}
        data-testid={`checkout-${field}`}
      />
      {errors[field] && <p className="text-xs text-red-500 mt-1">{errors[field]}</p>}
    </div>
  );

  return (
    <div className="page-enter min-h-screen bg-[#FDF9F1] pt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm text-[#1A1A2E]/55 hover:text-[#F5B731] mb-8 transition-colors"
        >
          <ArrowLeft size={16} /> Back to Product
        </button>

        <h1 className="text-3xl font-black text-[#1A1A2E] mb-8">Checkout</h1>

        <div className="grid lg:grid-cols-5 gap-8">

          {/* ── Left: Forms ── */}
          <div className="lg:col-span-3 space-y-6">

            {/* Shipping Info */}
            <div className="bg-white rounded-3xl border border-[#F5EDD8] p-6 shadow-sm">
              <h2 className="font-black text-[#1A1A2E] mb-5 flex items-center gap-2">
                <Truck size={18} className="text-[#F5B731]" /> Shipping Information
              </h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2"><Input field="name" placeholder="Full Name" /></div>
                <Input field="email" placeholder="Email Address" type="email" />
                <Input field="phone" placeholder="Phone Number" type="tel" />
                <div className="col-span-2">
                  <Input field="address" placeholder="Shipping Address (House No, Street, City, State, PIN)" />
                </div>
              </div>
            </div>

            {/* Coupon */}
            <div className="bg-white rounded-3xl border border-[#F5EDD8] p-6 shadow-sm">
              <h2 className="font-black text-[#1A1A2E] mb-4 flex items-center gap-2">
                <Tag size={18} className="text-[#F5B731]" /> Coupon Code
              </h2>
              <div className="flex gap-3">
                <input
                  type="text"
                  placeholder="Enter coupon code (Try: MINDLAB10)"
                  value={coupon}
                  onChange={e => setCoupon(e.target.value)}
                  disabled={couponApplied}
                  className="flex-1 px-4 py-3 text-sm border border-[#F5EDD8] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#F5B731]/25 focus:border-[#F5B731] disabled:bg-[#FDF9F1] disabled:text-[#1A1A2E]/40 transition-all"
                  data-testid="coupon-input"
                />
                <button
                  onClick={applyCoupon}
                  disabled={couponApplied}
                  data-testid="apply-coupon-btn"
                  className={`px-5 py-3 rounded-xl text-sm font-bold transition-all ${
                    couponApplied
                      ? "bg-green-100 text-green-600 cursor-default"
                      : "bg-[#1A1A2E] text-white hover:bg-[#F5B731] hover:text-[#1A1A2E] hover:-translate-y-0.5"
                  }`}
                >
                  {couponApplied ? "Applied!" : "Apply"}
                </button>
              </div>
              {couponApplied && (
                <p className="text-xs text-green-600 mt-2 flex items-center gap-1">
                  <CheckCircle size={12} /> MINDLAB10 — 10% off applied!
                </p>
              )}
            </div>

            {/* Payment Method */}
            <div className="bg-white rounded-3xl border border-[#F5EDD8] p-6 shadow-sm">
              <h2 className="font-black text-[#1A1A2E] mb-4 flex items-center gap-2">
                <CreditCard size={18} className="text-[#F5B731]" /> Payment Method
              </h2>
              <div className="space-y-3">
                {payMethods.map(m => (
                  <button
                    key={m.id}
                    onClick={() => setPayMethod(m.id)}
                    data-testid={`payment-${m.id}`}
                    className={`w-full flex items-center gap-3 p-4 rounded-2xl border-2 transition-all ${
                      payMethod === m.id
                        ? "border-[#F5B731] bg-[#F5B731]/10"
                        : "border-[#F5EDD8] hover:border-[#F5B731]/40"
                    }`}
                  >
                    <m.icon size={20} className={payMethod === m.id ? "text-[#1A1A2E]" : "text-[#1A1A2E]/40"} />
                    <span className={`font-semibold text-sm ${payMethod === m.id ? "text-[#1A1A2E]" : "text-[#1A1A2E]/60"}`}>
                      {m.label}
                    </span>
                    <div className={`ml-auto w-4 h-4 rounded-full border-2 flex items-center justify-center ${payMethod === m.id ? "border-[#F5B731] bg-[#F5B731]" : "border-[#F5EDD8]"}`}>
                      {payMethod === m.id && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                    </div>
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2 mt-4 p-3 bg-[#F5B731]/10 rounded-xl border border-[#F5B731]/30">
                <Shield size={14} className="text-[#1A1A2E] flex-shrink-0" />
                <p className="text-xs text-[#1A1A2E]/70">Payment powered by Razorpay — 100% secure & encrypted</p>
              </div>
            </div>
          </div>

          {/* ── Right: Order Summary ── */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-3xl border border-[#F5EDD8] p-6 sticky top-24 shadow-sm">
              <h2 className="font-black text-[#1A1A2E] mb-5">Order Summary</h2>

              {/* Product */}
              <div className="flex gap-4 mb-5 pb-5 border-b border-[#F5EDD8]">
                <img src={product.image} alt={product.title} className="w-16 h-16 object-cover rounded-xl flex-shrink-0 border border-[#F5EDD8]" />
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-[#1A1A2E] text-sm truncate">{product.title}</p>
                  <p className="text-xs text-[#1A1A2E]/45 mt-0.5">{product.category}</p>
                  {/* Qty controls */}
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      onClick={() => setQty(q => Math.max(1, q - 1))}
                      className="w-7 h-7 rounded-lg bg-[#F5EDD8]/60 flex items-center justify-center text-[#1A1A2E] hover:bg-[#F5B731]/30 transition-colors font-bold"
                      data-testid="qty-minus"
                    >-</button>
                    <span className="text-sm font-bold text-[#1A1A2E] w-6 text-center" data-testid="qty-value">{qty}</span>
                    <button
                      onClick={() => setQty(q => Math.min(product.stock, q + 1))}
                      className="w-7 h-7 rounded-lg bg-[#F5EDD8]/60 flex items-center justify-center text-[#1A1A2E] hover:bg-[#F5B731]/30 transition-colors font-bold"
                      data-testid="qty-plus"
                    >+</button>
                  </div>
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="space-y-3 text-sm mb-5">
                <div className="flex justify-between">
                  <span className="text-[#1A1A2E]/55">Price ({qty}x)</span>
                  <span className="font-semibold text-[#1A1A2E]">₹{base.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#1A1A2E]/55">GST (18%)</span>
                  <span className="font-semibold text-[#1A1A2E]">₹{gst.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="flex items-center gap-1 text-[#1A1A2E]/55"><Truck size={13} /> Shipping</span>
                  <span className={shipping === 0 ? "text-green-600 font-semibold" : "font-semibold text-[#1A1A2E]"}>
                    {shipping === 0 ? "FREE" : `₹${shipping}`}
                  </span>
                </div>
                {couponApplied && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount (10%)</span>
                    <span>-₹{discount.toLocaleString()}</span>
                  </div>
                )}
              </div>

              <div className="border-t border-[#F5EDD8] pt-4 flex justify-between items-center mb-6">
                <span className="font-black text-[#1A1A2E] text-lg">Total</span>
                <span className="font-black text-2xl text-[#F5B731]">₹{total.toLocaleString()}</span>
              </div>

              <button
                onClick={placeOrder}
                disabled={loading}
                data-testid="place-order-btn"
                className="w-full flex items-center justify-center gap-2 bg-[#1A1A2E] text-white font-bold py-4 rounded-full shadow-lg hover:bg-[#F5B731] hover:text-[#1A1A2E] hover:-translate-y-0.5 transition-all disabled:opacity-60 disabled:cursor-not-allowed disabled:translate-y-0"
              >
                {loading
                  ? <><Loader size={18} className="animate-spin" /> Processing...</>
                  : <><ShoppingCart size={18} /> Place Order</>
                }
              </button>

              <div className="flex items-center justify-center gap-4 mt-4 text-xs text-[#1A1A2E]/40">
                <span className="flex items-center gap-1"><Shield size={11} /> Secure Checkout</span>
                <span>•</span>
                <span className="flex items-center gap-1"><CheckCircle size={11} /> 30-Day Returns</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
