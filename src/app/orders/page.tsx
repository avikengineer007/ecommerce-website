'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useSession } from 'next-auth/react';
import { 
  ShoppingBag, 
  ChevronDown, 
  ChevronUp, 
  CheckCircle2, 
  Truck, 
  PackageCheck, 
  Calendar,
  DollarSign,
  ArrowRight,
  UserCheck
} from 'lucide-react';
import { IMAGE_PLACEHOLDER } from '@/lib/mockProducts';

interface OrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  selectedSize?: string;
  selectedColor?: string;
}

interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  total: number;
  status: string; // Placed, Shipped, Out for Delivery, Delivered
  createdAt: string;
}

export default function OrdersPage() {
  const { data: session } = useSession();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await fetch('/api/orders');
        if (res.ok) {
          const data = await res.json();
          setOrders(data.orders || []);
          
          // Expand the first order by default if it exists
          if (data.orders && data.orders.length > 0) {
            setExpandedOrderId(data.orders[0].id);
          }
        }
      } catch (err) {
        console.error("Failed to load orders:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [session]);

  const toggleExpand = (id: string) => {
    setExpandedOrderId(prev => prev === id ? null : id);
  };

  const getStatusStep = (status: string) => {
    const lower = status.toLowerCase();
    if (lower === 'placed') return 1;
    if (lower === 'shipped') return 2;
    if (lower === 'out for delivery') return 3;
    if (lower === 'delivered') return 4;
    return 1;
  };

  const getStatusColor = (status: string) => {
    const lower = status.toLowerCase();
    if (lower === 'placed') return 'bg-blue-100 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400';
    if (lower === 'shipped') return 'bg-indigo-100 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400';
    if (lower === 'out for delivery') return 'bg-amber-100 text-amber-600 dark:bg-amber-950/40 dark:text-amber-400';
    if (lower === 'delivered') return 'bg-emerald-100 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400';
    return 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400';
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center space-y-4">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-slate-300 border-t-[#1A3E8C] mx-auto"></div>
        <p className="text-slate-500 font-medium font-sans">Loading orders...</p>
      </div>
    );
  }

  // If there are no orders
  if (orders.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center space-y-6">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400">
          <ShoppingBag className="h-8 w-8" />
        </div>
        <div className="space-y-2">
          <h2 className="text-xl font-extrabold tracking-tight">No Orders Yet</h2>
          <p className="text-sm text-slate-500 font-light max-w-sm mx-auto">
            You haven't placed any orders on JKart. Once you complete a purchase, your tracking details will show up here.
          </p>
        </div>
        <Link
          href="/products"
          className="inline-flex items-center space-x-2 rounded-full bg-[#1A3E8C] px-6 py-3 text-sm font-bold text-white shadow hover:bg-[#132E6B] dark:bg-[#FFC107] dark:text-[#1A3E8C] dark:hover:bg-[#E0A800] transition-colors"
        >
          <span>Browse Products</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      
      {/* Title */}
      <div className="space-y-1">
        <h1 className="text-2xl font-extrabold tracking-tight">Your Orders</h1>
        <p className="text-xs text-slate-400 font-light flex items-center space-x-1">
          <UserCheck className="h-3.5 w-3.5" />
          <span>Showing records for {session?.user?.name || 'Guest Checkout'}</span>
        </p>
      </div>

      <div className="space-y-4">
        {orders.map((order) => {
          const isExpanded = expandedOrderId === order.id;
          const currentStep = getStatusStep(order.status);
          const orderDate = new Date(order.createdAt).toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
          });

          return (
            <div 
              key={order.id}
              className="rounded-2xl border border-border-color bg-card-bg overflow-hidden shadow-sm transition-all duration-300"
            >
              
              {/* Order Header Summary Row (Clickable to toggle details) */}
              <div 
                onClick={() => toggleExpand(order.id)}
                className="p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 cursor-pointer hover:bg-slate-50/50 dark:hover:bg-slate-900/10 transition-colors"
              >
                <div className="space-y-1">
                  <div className="flex items-center space-x-2.5">
                    <span className="text-xs text-slate-400 font-light">Order ID:</span>
                    <span className="text-sm font-extrabold uppercase tracking-tight text-slate-800 dark:text-slate-200">
                      {order.id}
                    </span>
                  </div>
                  <div className="flex items-center space-x-4 text-xs text-slate-400 font-light pt-0.5">
                    <span className="flex items-center space-x-1">
                      <Calendar className="h-3.5 w-3.5" />
                      <span>{orderDate}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <DollarSign className="h-3.5 w-3.5" />
                      <strong className="text-slate-600 dark:text-slate-400">₹{order.total.toLocaleString('en-IN')}</strong>
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-4">
                  <span className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wide ${getStatusColor(order.status)}`}>
                    {order.status}
                  </span>
                  
                  <button className="rounded-lg p-1 text-slate-400 hover:text-slate-600">
                    {isExpanded ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                  </button>
                </div>
              </div>

              {/* Order Expanded Details Area */}
              {isExpanded && (
                <div className="border-t border-border-color p-5 space-y-6 bg-slate-50/30 dark:bg-slate-900/5 transition-all animate-in fade-in duration-200">
                  
                  {/* TRACKING TIMELINE DIAGRAM */}
                  <div className="space-y-4">
                    <h4 className="font-bold text-xs text-slate-400 uppercase tracking-wider">Tracking Timeline</h4>
                    <div className="relative flex justify-between items-center max-w-md mx-auto pt-2">
                      
                      {/* Timeline Connector lines */}
                      <div className="absolute left-[10%] right-[10%] top-[14px] h-[3px] bg-slate-200 dark:bg-slate-800 -z-10">
                        <div 
                          className="h-full bg-emerald-500 transition-all duration-500"
                          style={{ width: `${(Math.max(0, currentStep - 1) / 3) * 100}%` }}
                        ></div>
                      </div>

                      {/* Step 1: Placed */}
                      <div className="flex flex-col items-center space-y-1.5 w-[20%] text-center">
                        <div className={`h-8 w-8 flex items-center justify-center rounded-full border-2 bg-white dark:bg-slate-950 font-bold text-xs ${
                          currentStep >= 1 ? 'border-emerald-500 text-emerald-500' : 'border-slate-300 text-slate-400'
                        }`}>
                          {currentStep >= 1 ? <CheckCircle2 className="h-4 w-4 fill-emerald-500 text-white" /> : '1'}
                        </div>
                        <span className="text-[10px] font-bold text-slate-600 dark:text-slate-400 leading-tight">Placed</span>
                      </div>

                      {/* Step 2: Shipped */}
                      <div className="flex flex-col items-center space-y-1.5 w-[20%] text-center">
                        <div className={`h-8 w-8 flex items-center justify-center rounded-full border-2 bg-white dark:bg-slate-950 font-bold text-xs ${
                          currentStep >= 2 ? 'border-emerald-500 text-emerald-500' : 'border-slate-300 text-slate-400'
                        }`}>
                          {currentStep > 2 ? <CheckCircle2 className="h-4 w-4 fill-emerald-500 text-white" /> : currentStep === 2 ? <Truck className="h-4 w-4 animate-bounce text-emerald-500" /> : '2'}
                        </div>
                        <span className="text-[10px] font-bold text-slate-600 dark:text-slate-400 leading-tight">Shipped</span>
                      </div>

                      {/* Step 3: Out for Delivery */}
                      <div className="flex flex-col items-center space-y-1.5 w-[20%] text-center">
                        <div className={`h-8 w-8 flex items-center justify-center rounded-full border-2 bg-white dark:bg-slate-950 font-bold text-xs ${
                          currentStep >= 3 ? 'border-emerald-500 text-emerald-500' : 'border-slate-300 text-slate-400'
                        }`}>
                          {currentStep > 3 ? <CheckCircle2 className="h-4 w-4 fill-emerald-500 text-white" /> : currentStep === 3 ? <Truck className="h-4 w-4 animate-bounce text-emerald-500" /> : '3'}
                        </div>
                        <span className="text-[10px] font-bold text-slate-600 dark:text-slate-400 leading-tight">Out for Delivery</span>
                      </div>

                      {/* Step 4: Delivered */}
                      <div className="flex flex-col items-center space-y-1.5 w-[20%] text-center">
                        <div className={`h-8 w-8 flex items-center justify-center rounded-full border-2 bg-white dark:bg-slate-950 font-bold text-xs ${
                          currentStep >= 4 ? 'border-emerald-500 text-emerald-500 font-extrabold' : 'border-slate-300 text-slate-400'
                        }`}>
                          {currentStep >= 4 ? <PackageCheck className="h-4.5 w-4.5 text-emerald-500" /> : '4'}
                        </div>
                        <span className="text-[10px] font-bold text-slate-600 dark:text-slate-400 leading-tight">Delivered</span>
                      </div>

                    </div>
                  </div>

                  {/* PRODUCTS LIST INSIDE ORDER */}
                  <div className="space-y-3 pt-4 border-t border-border-color border-dashed">
                    <h4 className="font-bold text-xs text-slate-400 uppercase tracking-wider">Ordered Items</h4>
                    <div className="divide-y divide-border-color">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between py-2 text-xs md:text-sm font-sans">
                          <div className="flex items-center space-x-3 max-w-[80%]">
                            <img 
                              src={item.image} 
                              alt="" 
                              className="h-9 w-9 rounded object-cover bg-slate-100"
                              onError={(e) => { e.currentTarget.src = IMAGE_PLACEHOLDER; }}
                            />
                            <div className="truncate">
                              <p className="font-bold text-slate-800 dark:text-slate-200 truncate">{item.name}</p>
                              <p className="text-[10px] text-slate-400 font-light mt-0.5">
                                Qty: {item.quantity}
                                {item.selectedSize && ` | Size: ${item.selectedSize}`}
                                {item.selectedColor && ` | Color: ${item.selectedColor}`}
                              </p>
                            </div>
                          </div>
                          <span className="font-extrabold text-slate-950 dark:text-white shrink-0">
                            ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              )}

            </div>
          );
        })}
      </div>

    </div>
  );
}
