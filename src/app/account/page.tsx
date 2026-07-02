'use client';

import React, { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { 
  User, 
  MapPin, 
  CreditCard, 
  Plus, 
  Trash2, 
  Mail, 
  ShieldAlert,
  Save,
  CheckCircle
} from 'lucide-react';

export default function AccountPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  
  const [mounted, setMounted] = useState(false);

  // Address list state
  const [addresses, setAddresses] = useState<any[]>([
    { id: 'addr-1', line1: '102, Shanti Heights, Link Road', city: 'Mumbai', state: 'Maharashtra', pincode: '400053' }
  ]);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [newAddress, setNewAddress] = useState({ line1: '', city: '', state: '', pincode: '' });

  // Mock Payment list state
  const [payments, setPayments] = useState<any[]>([
    { id: 'pay-1', type: 'card', name: 'Visa Debit Card', detail: '•••• •••• •••• 4242' },
    { id: 'pay-2', type: 'upi', name: 'Google Pay UPI', detail: 'testadmin@okaxis' }
  ]);
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [newPayment, setNewPayment] = useState({ type: 'card', detail: '', name: '' });

  // Hydration and auth guard
  useEffect(() => {
    setMounted(true);
    if (status === 'unauthenticated') {
      router.push('/login');
    }
  }, [status, router]);

  if (!mounted || status === 'loading') {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center space-y-4">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-slate-300 border-t-[#1A3E8C] mx-auto"></div>
        <p className="text-slate-500 font-medium font-sans">Loading account details...</p>
      </div>
    );
  }

  // Double check auth
  if (status === 'unauthenticated') {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center">
        <p className="text-red-500 font-medium">Access Denied. Redirecting to login...</p>
      </div>
    );
  }

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAddress.line1 || !newAddress.city || !newAddress.state || !newAddress.pincode) return;

    setAddresses([...addresses, {
      id: `addr-${Math.random().toString(36).substr(2, 9)}`,
      ...newAddress
    }]);
    setShowAddressForm(false);
    setNewAddress({ line1: '', city: '', state: '', pincode: '' });
  };

  const handleDeleteAddress = (id: string) => {
    setAddresses(addresses.filter(a => a.id !== id));
  };

  const handleAddPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPayment.detail || !newPayment.name) return;

    setPayments([...payments, {
      id: `pay-${Math.random().toString(36).substr(2, 9)}`,
      type: newPayment.type,
      name: newPayment.name,
      detail: newPayment.type === 'card' ? `•••• •••• •••• ${newPayment.detail.slice(-4)}` : newPayment.detail
    }]);
    setShowPaymentForm(false);
    setNewPayment({ type: 'card', detail: '', name: '' });
  };

  const handleDeletePayment = (id: string) => {
    setPayments(payments.filter(p => p.id !== id));
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      <h1 className="text-2xl font-extrabold tracking-tight">Your Account Settings</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Left column: PROFILE INFO */}
        <div className="md:col-span-1 space-y-6">
          <div className="rounded-2xl border border-border-color bg-card-bg p-6 text-center space-y-4 shadow-sm">
            <div className="mx-auto h-20 w-20 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500">
              <User className="h-10 w-10 text-[#1A3E8C] dark:text-[#FFC107]" />
            </div>
            <div>
              <h2 className="text-lg font-bold">{session?.user?.name || 'JKart Customer'}</h2>
              <p className="text-xs text-slate-400 font-light mt-0.5 flex items-center justify-center space-x-1">
                <Mail className="h-3.5 w-3.5 inline" />
                <span>{session?.user?.email}</span>
              </p>
            </div>
            <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/50 py-2 px-3 text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold flex items-center justify-center space-x-1">
              <CheckCircle className="h-3.5 w-3.5" />
              <span>Verified Account Profile</span>
            </div>
          </div>
        </div>

        {/* Right column: ADDRESSES & PAYMENTS */}
        <div className="md:col-span-2 space-y-6">
          
          {/* SAVED ADDRESSES SECTION */}
          <div className="rounded-2xl border border-border-color bg-card-bg p-6 shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-border-color pb-3">
              <h3 className="font-bold text-base flex items-center space-x-2">
                <MapPin className="h-4.5 w-4.5 text-[#1A3E8C] dark:text-[#FFC107]" />
                <span>Saved Shipping Addresses</span>
              </h3>
              {!showAddressForm && (
                <button
                  onClick={() => setShowAddressForm(true)}
                  className="text-xs font-bold text-[#1A3E8C] dark:text-[#FFC107] flex items-center space-x-1 hover:underline"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add New</span>
                </button>
              )}
            </div>

            {/* Address listing */}
            <div className="space-y-3">
              {addresses.map((addr) => (
                <div 
                  key={addr.id}
                  className="flex items-start justify-between rounded-xl border border-border-color p-4 bg-slate-50/20 dark:bg-slate-900/5"
                >
                  <div className="text-xs">
                    <p className="font-bold text-slate-800 dark:text-slate-200">{session?.user?.name}</p>
                    <p className="text-slate-500 font-light mt-0.5">{addr.line1}</p>
                    <p className="text-slate-400 font-light text-[11px] mt-0.5">{addr.city}, {addr.state} — {addr.pincode}</p>
                  </div>
                  <button
                    onClick={() => handleDeleteAddress(addr.id)}
                    className="text-slate-400 hover:text-red-500 rounded p-1 hover:bg-red-50 dark:hover:bg-red-950/20 transition-all shrink-0"
                    title="Delete address"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>

            {/* Address Input Form */}
            {showAddressForm && (
              <form onSubmit={handleAddAddress} className="border border-border-color rounded-xl p-4 bg-slate-50/50 dark:bg-slate-900/10 space-y-3">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">New Shipping Details</h4>
                <div className="space-y-2 text-xs">
                  <input
                    type="text"
                    placeholder="Street Address Line 1"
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
                <div className="flex justify-end gap-2 pt-2 text-xs">
                  <button 
                    type="button" 
                    onClick={() => setShowAddressForm(false)}
                    className="rounded-lg px-3 py-1.5 border border-border-color hover:bg-slate-100"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    className="rounded-lg bg-slate-800 text-white hover:bg-slate-900 px-3.5 py-1.5 font-bold dark:bg-slate-700"
                  >
                    Save Address
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* MOCK SAVED PAYMENT METHODS */}
          <div className="rounded-2xl border border-border-color bg-card-bg p-6 shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-border-color pb-3">
              <h3 className="font-bold text-base flex items-center space-x-2">
                <CreditCard className="h-4.5 w-4.5 text-[#1A3E8C] dark:text-[#FFC107]" />
                <span>Saved Payment Options</span>
              </h3>
              {!showPaymentForm && (
                <button
                  onClick={() => setShowPaymentForm(true)}
                  className="text-xs font-bold text-[#1A3E8C] dark:text-[#FFC107] flex items-center space-x-1 hover:underline"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add Mock</span>
                </button>
              )}
            </div>

            {/* Payment listings */}
            <div className="space-y-3">
              {payments.map((pay) => (
                <div 
                  key={pay.id}
                  className="flex items-center justify-between rounded-xl border border-border-color p-4 bg-slate-50/20 dark:bg-slate-900/5"
                >
                  <div className="text-xs flex items-center space-x-3">
                    <div className="rounded bg-slate-100 dark:bg-slate-800 p-2 text-slate-500">
                      <CreditCard className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-800 dark:text-slate-200">{pay.name}</p>
                      <p className="text-slate-500 font-light text-[10px] tracking-wide mt-0.5">{pay.detail}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDeletePayment(pay.id)}
                    className="text-slate-400 hover:text-red-500 rounded p-1 hover:bg-red-50 dark:hover:bg-red-950/20 transition-all shrink-0"
                    title="Delete payment option"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>

            {/* Payment Input Form */}
            {showPaymentForm && (
              <form onSubmit={handleAddPayment} className="border border-border-color rounded-xl p-4 bg-slate-50/50 dark:bg-slate-900/10 space-y-3">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">New Mock Credential</h4>
                <div className="space-y-3 text-xs">
                  <div className="flex gap-4">
                    <label className="flex items-center space-x-1.5 cursor-pointer">
                      <input 
                        type="radio" 
                        name="pay-type" 
                        checked={newPayment.type === 'card'} 
                        onChange={() => setNewPayment({ ...newPayment, type: 'card', name: 'Visa Debit Card' })}
                      />
                      <span>Card</span>
                    </label>
                    <label className="flex items-center space-x-1.5 cursor-pointer">
                      <input 
                        type="radio" 
                        name="pay-type" 
                        checked={newPayment.type === 'upi'} 
                        onChange={() => setNewPayment({ ...newPayment, type: 'upi', name: 'UPI ID Address' })}
                      />
                      <span>UPI ID</span>
                    </label>
                  </div>

                  <input
                    type="text"
                    placeholder="Friendly Provider Name (e.g. HDFC Credit Card)"
                    value={newPayment.name}
                    onChange={(e) => setNewPayment({ ...newPayment, name: e.target.value })}
                    className="w-full rounded-lg border border-gray-300 bg-background px-3 py-2 focus:outline-none dark:border-gray-700"
                    required
                  />

                  <input
                    type="text"
                    placeholder={newPayment.type === 'card' ? '16 Digit Card Number' : 'VPA address (e.g. name@upi)'}
                    value={newPayment.detail}
                    onChange={(e) => setNewPayment({ ...newPayment, detail: e.target.value })}
                    className="w-full rounded-lg border border-gray-300 bg-background px-3 py-2 focus:outline-none dark:border-gray-700"
                    required
                  />
                </div>
                
                <div className="flex justify-end gap-2 pt-2 text-xs">
                  <button 
                    type="button" 
                    onClick={() => setShowPaymentForm(false)}
                    className="rounded-lg px-3 py-1.5 border border-border-color hover:bg-slate-100"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    className="rounded-lg bg-slate-800 text-white hover:bg-slate-900 px-3.5 py-1.5 font-bold dark:bg-slate-700"
                  >
                    Save Method
                  </button>
                </div>
              </form>
            )}
          </div>

        </div>

      </div>

    </div>
  );
}
