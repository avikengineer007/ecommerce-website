'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { 
  MapPin, 
  CreditCard, 
  ShoppingBag, 
  ArrowLeft, 
  CheckCircle2, 
  Truck, 
  Coins, 
  Lock,
  Plus
} from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';

export default function CheckoutPage() {
  const router = useRouter();
  const { data: session } = useSession();
  
  const [mounted, setMounted] = useState(false);
  const [activeStep, setActiveStep] = useState(1);

  // Zustand Store
  const { items, getTotal, getSubtotal, getDiscount, getDeliveryCharge, clearCart } = useCartStore();

  // Step 1: Address State
  const [addresses, setAddresses] = useState<any[]>([
    { id: 'addr-1', line1: '102, Shanti Heights, Link Road', city: 'Mumbai', state: 'Maharashtra', pincode: '400053' }
  ]);
  const [selectedAddressId, setSelectedAddressId] = useState('addr-1');
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [newAddress, setNewAddress] = useState({ line1: '', city: '', state: '', pincode: '' });

  // Step 2: Payment State
  const [paymentMethod, setPaymentMethod] = useState('cod'); // cod, upi, card
  const [cardDetails, setCardDetails] = useState({ number: '', name: '', expiry: '', cvv: '' });
  const [upiId, setUpiId] = useState('');

  // Confirmation state
  const [loading, setLoading] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<any | null>(null);

  // Hydration fix & redirect if empty
  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted && items.length === 0 && !completedOrder) {
      const timer = setTimeout(() => {
        router.push('/');
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [mounted, items, completedOrder, router]);

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAddress.line1 || !newAddress.city || !newAddress.state || !newAddress.pincode) return;

    const added = {
      id: `addr-${Math.random().toString(36).substr(2, 9)}`,
      ...newAddress
    };
    setAddresses([...addresses, added]);
    setSelectedAddressId(added.id);
    setShowAddressForm(false);
    setNewAddress({ line1: '', city: '', state: '', pincode: '' });
  };

  const handlePlaceOrder = async () => {
    setLoading(true);
    try {
      const address = addresses.find(a => a.id === selectedAddressId);
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: items.map(item => ({
            productId: item.product.id,
            name: item.product.name,
            price: item.product.price,
            quantity: item.quantity,
            image: item.product.images[0],
            selectedSize: item.selectedSize,
            selectedColor: item.selectedColor
          })),
          total: getTotal(),
          address,
          payment: {
            method: paymentMethod,
            details: paymentMethod === 'card' ? { number: cardDetails.number.slice(-4) } : paymentMethod === 'upi' ? { upiId } : {}
          }
        })
      });

      if (res.ok) {
        const data = await res.json();
        setCompletedOrder(data.order);
        clearCart();
      } else {
        alert("Failed to place order. Please try again.");
      }
    } catch (err) {
      console.error("Failed to checkout:", err);
      alert("Something went wrong during checkout.");
    } finally {
      setLoading(false);
    }
  };

  if (!mounted) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center space-y-4">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-slate-300 border-t-[#1A3E8C] mx-auto"></div>
        <p className="text-slate-500 font-medium font-sans">Loading checkout...</p>
      </div>
    );
  }

  // Success view
  if (completedOrder) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center space-y-8 animate-in fade-in-50 duration-500">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-950/30 text-emerald-500">
          <CheckCircle2 className="h-10 w-10 animate-bounce" />
        </div>
        
        <div className="space-y-2">
          <h2 className="text-2xl font-extrabold tracking-tight">Order Placed Successfully!</h2>
          <p className="text-sm text-slate-500 font-light max-w-md mx-auto">
            Thank you for shopping on JKart. Your order has been registered and is being prepared for dispatch.
          </p>
        </div>

        <div className="rounded-2xl border border-border-color bg-slate-50 dark:bg-slate-900/10 p-6 text-left space-y-3 font-sans">
          <div className="flex justify-between text-xs">
            <span className="text-slate-400">Order ID:</span>
            <span className="font-bold text-slate-800 dark:text-slate-200 uppercase">{completedOrder.id}</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-slate-400">Status:</span>
            <span className="rounded-full bg-blue-100 dark:bg-blue-950/50 px-2.5 py-0.5 text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase">
              {completedOrder.status}
            </span>
          </div>
          <div className="flex justify-between text-xs border-t border-border-color border-dashed pt-3">
            <span className="font-semibold text-slate-600 dark:text-slate-400">Total Charged:</span>
            <span className="text-sm font-extrabold text-[#1A3E8C] dark:text-[#FFC107]">
              ₹{completedOrder.total.toLocaleString('en-IN')}
            </span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <Link
            href="/orders"
            className="flex-1 flex items-center justify-center rounded-xl bg-[#1A3E8C] text-white hover:bg-[#132E6B] dark:bg-[#FFC107] dark:text-[#1A3E8C] dark:hover:bg-[#E0A800] py-3 text-sm font-bold shadow-sm transition-colors text-center"
          >
            Track Order Progress
          </Link>
          <Link
            href="/"
            className="flex-1 flex items-center justify-center rounded-xl border-2 border-border-color hover:bg-slate-100 dark:hover:bg-slate-900/50 py-3 text-sm font-bold transition-colors text-center"
          >
            Back to Homepage
          </Link>
        </div>
      </div>
    );
  }

  // If cart is empty during page load, route them away
  if (items.length === 0 && !completedOrder) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center space-y-4">
        <p className="text-slate-500 font-medium">Your shopping basket is currently empty. Redirecting...</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      
      {/* Back button */}
      <Link href="/cart" className="inline-flex items-center space-x-1 text-xs font-bold text-slate-400 hover:text-slate-600">
        <ArrowLeft className="h-4.5 w-4.5" />
        <span>Return to Cart</span>
      </Link>

      <h1 className="text-2xl font-extrabold tracking-tight">Secure Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* CHECKOUT FLOW WIZARD (Left) */}
        <div className="lg:col-span-2 space-y-4">
          
          {/* STEP 1: DELIVERY ADDRESS */}
          <div className="rounded-2xl border border-border-color bg-card-bg overflow-hidden shadow-sm">
            <div className={`p-4 flex items-center justify-between text-white ${activeStep === 1 ? 'bg-[#1A3E8C] dark:bg-slate-800' : 'bg-slate-800'}`}>
              <div className="flex items-center space-x-2">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#1A3E8C] font-bold text-xs">
                  1
                </div>
                <h3 className="font-bold text-sm">Delivery Address</h3>
              </div>
              {activeStep > 1 && (
                <button 
                  onClick={() => setActiveStep(1)} 
                  className="text-xs font-semibold text-[#FFC107] hover:underline"
                >
                  Edit
                </button>
              )}
            </div>

            {activeStep === 1 && (
              <div className="p-5 space-y-4">
                <div className="space-y-3">
                  {addresses.map((addr) => (
                    <label 
                      key={addr.id}
                      className={`flex items-start rounded-xl border p-4 cursor-pointer transition-all ${
                        selectedAddressId === addr.id 
                          ? 'border-[#1A3E8C] bg-[#1A3E8C]/5 dark:border-[#FFC107] dark:bg-[#FFC107]/5' 
                          : 'border-border-color hover:border-slate-300'
                      }`}
                    >
                      <input
                        type="radio"
                        name="checkout-address"
                        checked={selectedAddressId === addr.id}
                        onChange={() => setSelectedAddressId(addr.id)}
                        className="mt-1 border-gray-300 text-[#1A3E8C] focus:ring-[#1A3E8C] dark:border-gray-700"
                      />
                      <div className="ml-3 text-sm">
                        <p className="font-bold">{session?.user?.name || 'Guest User'}</p>
                        <p className="text-slate-500 font-light mt-0.5">{addr.line1}</p>
                        <p className="text-slate-400 font-light text-xs mt-0.5">{addr.city}, {addr.state} — {addr.pincode}</p>
                      </div>
                    </label>
                  ))}
                </div>

                {/* Add new Address */}
                {!showAddressForm ? (
                  <button
                    onClick={() => setShowAddressForm(true)}
                    className="flex items-center space-x-1.5 rounded-lg border border-dashed border-gray-300 dark:border-gray-700 hover:border-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900/50 w-full py-3.5 justify-center text-xs font-bold transition-all"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Add New Delivery Address</span>
                  </button>
                ) : (
                  <form onSubmit={handleAddAddress} className="border border-border-color rounded-xl p-4 bg-slate-50/50 dark:bg-slate-900/10 space-y-3">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">New Address Form</h4>
                    <div className="space-y-2 text-xs">
                      <input
                        type="text"
                        placeholder="Street Address / Area Line 1"
                        value={newAddress.line1}
                        onChange={(e) => setNewAddress({ ...newAddress, line1: e.target.value })}
                        className="w-full rounded-lg border border-gray-300 bg-background px-3 py-2 focus:outline-none dark:border-gray-700"
                        required
                      />
                      <div className="grid grid-cols-3 gap-2">
                        <input
                          type="text"
                          placeholder="City"
                          value={newAddress.city}
                          onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
                          className="w-full rounded-lg border border-gray-300 bg-background px-3 py-2 focus:outline-none dark:border-gray-700"
                          required
                        />
                        <input
                          type="text"
                          placeholder="State"
                          value={newAddress.state}
                          onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })}
                          className="w-full rounded-lg border border-gray-300 bg-background px-3 py-2 focus:outline-none dark:border-gray-700"
                          required
                        />
                        <input
                          type="text"
                          placeholder="Pincode"
                          value={newAddress.pincode}
                          onChange={(e) => setNewAddress({ ...newAddress, pincode: e.target.value })}
                          className="w-full rounded-lg border border-gray-300 bg-background px-3 py-2 focus:outline-none dark:border-gray-700"
                          required
                        />
                      </div>
                    </div>
                    <div className="flex justify-end gap-2 pt-2">
                      <button 
                        type="button" 
                        onClick={() => setShowAddressForm(false)}
                        className="rounded-lg px-3 py-1.5 border border-border-color text-xs hover:bg-slate-100"
                      >
                        Cancel
                      </button>
                      <button 
                        type="submit" 
                        className="rounded-lg bg-slate-800 text-white hover:bg-slate-900 px-3.5 py-1.5 text-xs font-bold dark:bg-slate-700"
                      >
                        Save Address
                      </button>
                    </div>
                  </form>
                )}

                <button
                  onClick={() => setActiveStep(2)}
                  className="rounded-lg bg-[#1A3E8C] text-white hover:bg-[#132E6B] dark:bg-[#FFC107] dark:text-[#1A3E8C] dark:hover:bg-[#E0A800] px-6 py-2.5 text-xs font-bold shadow transition-colors block ml-auto"
                >
                  Continue to Payment
                </button>
              </div>
            )}
          </div>

          {/* STEP 2: PAYMENT METHOD */}
          <div className="rounded-2xl border border-border-color bg-card-bg overflow-hidden shadow-sm">
            <div className={`p-4 flex items-center justify-between text-white ${activeStep === 2 ? 'bg-[#1A3E8C] dark:bg-slate-800' : 'bg-slate-800'}`}>
              <div className="flex items-center space-x-2">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#1A3E8C] font-bold text-xs">
                  2
                </div>
                <h3 className="font-bold text-sm">Payment Method</h3>
              </div>
              {activeStep > 2 && (
                <button 
                  onClick={() => setActiveStep(2)} 
                  className="text-xs font-semibold text-[#FFC107] hover:underline"
                >
                  Edit
                </button>
              )}
            </div>

            {activeStep === 2 && (
              <div className="p-5 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {/* COD */}
                  <label 
                    className={`flex items-start rounded-xl border p-4 cursor-pointer transition-all ${
                      paymentMethod === 'cod' 
                        ? 'border-[#1A3E8C] bg-[#1A3E8C]/5 dark:border-[#FFC107] dark:bg-[#FFC107]/5' 
                        : 'border-border-color hover:border-slate-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment-method"
                      checked={paymentMethod === 'cod'}
                      onChange={() => setPaymentMethod('cod')}
                      className="mt-1 border-gray-300 text-[#1A3E8C] focus:ring-[#1A3E8C] dark:border-gray-700"
                    />
                    <div className="ml-3 text-xs">
                      <p className="font-bold flex items-center space-x-1">
                        <Coins className="h-4 w-4" />
                        <span>Cash on Delivery</span>
                      </p>
                      <p className="text-slate-400 font-light mt-1">Pay with cash/UPI at delivery.</p>
                    </div>
                  </label>

                  {/* UPI */}
                  <label 
                    className={`flex items-start rounded-xl border p-4 cursor-pointer transition-all ${
                      paymentMethod === 'upi' 
                        ? 'border-[#1A3E8C] bg-[#1A3E8C]/5 dark:border-[#FFC107] dark:bg-[#FFC107]/5' 
                        : 'border-border-color hover:border-slate-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment-method"
                      checked={paymentMethod === 'upi'}
                      onChange={() => setPaymentMethod('upi')}
                      className="mt-1 border-gray-300 text-[#1A3E8C] focus:ring-[#1A3E8C] dark:border-gray-700"
                    />
                    <div className="ml-3 text-xs">
                      <p className="font-bold flex items-center space-x-1">
                        <MapPin className="h-4 w-4" />
                        <span>Instant UPI</span>
                      </p>
                      <p className="text-slate-400 font-light mt-1">Pay with PhonePe, GPay, etc.</p>
                    </div>
                  </label>

                  {/* CARD */}
                  <label 
                    className={`flex items-start rounded-xl border p-4 cursor-pointer transition-all ${
                      paymentMethod === 'card' 
                        ? 'border-[#1A3E8C] bg-[#1A3E8C]/5 dark:border-[#FFC107] dark:bg-[#FFC107]/5' 
                        : 'border-border-color hover:border-slate-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment-method"
                      checked={paymentMethod === 'card'}
                      onChange={() => setPaymentMethod('card')}
                      className="mt-1 border-gray-300 text-[#1A3E8C] focus:ring-[#1A3E8C] dark:border-gray-700"
                    />
                    <div className="ml-3 text-xs">
                      <p className="font-bold flex items-center space-x-1">
                        <CreditCard className="h-4 w-4" />
                        <span>Credit / Debit Card</span>
                      </p>
                      <p className="text-slate-400 font-light mt-1">All major Indian cards supported.</p>
                    </div>
                  </label>
                </div>

                {/* Sub Forms for UPI / Card */}
                {paymentMethod === 'upi' && (
                  <div className="border border-border-color rounded-xl p-4 bg-slate-50/50 dark:bg-slate-900/10 space-y-2 text-xs">
                    <label className="font-bold text-slate-500 uppercase tracking-wide">Enter UPI ID:</label>
                    <input
                      type="text"
                      placeholder="e.g. mobile@paytm or name@okaxis"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      className="w-full max-w-sm rounded-lg border border-gray-300 bg-background px-3 py-2 focus:outline-none dark:border-gray-700"
                    />
                  </div>
                )}

                {paymentMethod === 'card' && (
                  <div className="border border-border-color rounded-xl p-4 bg-slate-50/50 dark:bg-slate-900/10 space-y-3 text-xs max-w-md">
                    <label className="font-bold text-slate-500 uppercase tracking-wide">Card Details:</label>
                    <div className="space-y-2">
                      <input
                        type="text"
                        placeholder="Card Number"
                        value={cardDetails.number}
                        onChange={(e) => setCardDetails({ ...cardDetails, number: e.target.value })}
                        className="w-full rounded-lg border border-gray-300 bg-background px-3 py-2 focus:outline-none dark:border-gray-700"
                      />
                      <input
                        type="text"
                        placeholder="Cardholder Name"
                        value={cardDetails.name}
                        onChange={(e) => setCardDetails({ ...cardDetails, name: e.target.value })}
                        className="w-full rounded-lg border border-gray-300 bg-background px-3 py-2 focus:outline-none dark:border-gray-700"
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          placeholder="MM/YY"
                          value={cardDetails.expiry}
                          onChange={(e) => setCardDetails({ ...cardDetails, expiry: e.target.value })}
                          className="w-full rounded-lg border border-gray-300 bg-background px-3 py-2 focus:outline-none dark:border-gray-700"
                        />
                        <input
                          type="password"
                          placeholder="CVV"
                          value={cardDetails.cvv}
                          onChange={(e) => setCardDetails({ ...cardDetails, cvv: e.target.value })}
                          className="w-full rounded-lg border border-gray-300 bg-background px-3 py-2 focus:outline-none dark:border-gray-700"
                        />
                      </div>
                    </div>
                  </div>
                )}

                <button
                  onClick={() => setActiveStep(3)}
                  className="rounded-lg bg-[#1A3E8C] text-white hover:bg-[#132E6B] dark:bg-[#FFC107] dark:text-[#1A3E8C] dark:hover:bg-[#E0A800] px-6 py-2.5 text-xs font-bold shadow transition-colors block ml-auto"
                >
                  Review Order details
                </button>
              </div>
            )}
          </div>

          {/* STEP 3: ORDER REVIEW */}
          <div className="rounded-2xl border border-border-color bg-card-bg overflow-hidden shadow-sm">
            <div className={`p-4 flex items-center space-x-2 text-white bg-slate-800`}>
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#1A3E8C] font-bold text-xs">
                3
              </div>
              <h3 className="font-bold text-sm">Order Review & Completion</h3>
            </div>

            {activeStep === 3 && (
              <div className="p-5 space-y-4 text-sm font-sans">
                <div className="divide-y divide-border-color">
                  {items.map((item) => (
                    <div key={item.product.id} className="flex justify-between py-3">
                      <div className="max-w-[70%]">
                        <p className="font-bold text-xs truncate">{item.product.name}</p>
                        <p className="text-[10px] text-slate-400 font-light mt-0.5">
                          Quantity: {item.quantity} 
                          {item.selectedSize && ` | Size: ${item.selectedSize}`} 
                          {item.selectedColor && ` | Color: ${item.selectedColor}`}
                        </p>
                      </div>
                      <span className="font-extrabold text-xs">₹{(item.product.price * item.quantity).toLocaleString('en-IN')}</span>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl border border-dashed border-border-color p-4 bg-slate-50/50 dark:bg-slate-900/10 space-y-1.5 text-xs font-light">
                  <div className="flex justify-between text-slate-400">
                    <span>Delivered To:</span>
                    <span className="font-bold text-slate-700 dark:text-slate-300">
                      {addresses.find(a => a.id === selectedAddressId)?.line1}, {addresses.find(a => a.id === selectedAddressId)?.city}
                    </span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Payment Method:</span>
                    <span className="font-bold text-slate-700 dark:text-slate-300 uppercase">{paymentMethod}</span>
                  </div>
                </div>

                <button
                  onClick={handlePlaceOrder}
                  disabled={loading}
                  className="w-full flex items-center justify-center space-x-2 rounded-xl bg-gradient-to-r from-[#1A3E8C] to-indigo-700 text-white hover:from-[#132E6B] hover:to-indigo-850 py-3.5 text-sm font-extrabold shadow-md disabled:opacity-50 transition-colors"
                >
                  <Lock className="h-4 w-4 text-[#FFC107]" />
                  <span>{loading ? 'Processing Transaction...' : `Confirm & Place Order of ₹${getTotal().toLocaleString('en-IN')}`}</span>
                </button>
              </div>
            )}
          </div>

        </div>

        {/* RIGHT COLUMN: PRICE SUMMARY LAYOUT */}
        <div className="space-y-4 shrink-0">
          <div className="rounded-2xl border border-border-color bg-card-bg p-5 shadow-sm space-y-4">
            <h3 className="font-bold text-sm pb-2 border-b border-border-color">Basket Invoice</h3>
            
            <div className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400 font-light">
              <div className="flex justify-between">
                <span>Items Subtotal</span>
                <span className="text-slate-800 dark:text-slate-200">₹{getSubtotal().toLocaleString('en-IN')}</span>
              </div>
              {getDiscount() > 0 && (
                <div className="flex justify-between text-emerald-500 font-semibold">
                  <span>Coupon Discount</span>
                  <span>- ₹{getDiscount().toLocaleString('en-IN')}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Shipping charge</span>
                <span className="text-slate-800 dark:text-slate-200">
                  {getDeliveryCharge() === 0 ? (
                    <span className="text-emerald-500 font-semibold">FREE</span>
                  ) : (
                    `₹${getDeliveryCharge()}`
                  )}
                </span>
              </div>
            </div>

            <div className="pt-4 border-t border-border-color flex justify-between items-baseline">
              <span className="font-extrabold text-base">Grand Total</span>
              <span className="text-xl sm:text-2xl font-extrabold text-[#1A3E8C] dark:text-[#FFC107]">
                ₹{getTotal().toLocaleString('en-IN')}
              </span>
            </div>
            
            <div className="flex items-center justify-center space-x-1.5 text-[10px] text-slate-400 font-light pt-2">
              <Lock className="h-3 w-3" />
              <span>SSL 256-bit Encrypted Transaction</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
