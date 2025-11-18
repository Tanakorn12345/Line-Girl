"use client";

import React, { useState, useEffect } from "react";
import Navbar from "../../components/Navbar";
import { Loader2, ArrowLeftIcon, CheckCircle, CookingPot, XCircle, Clock } from "lucide-react";
import { MdManageHistory } from "react-icons/md";

//  เพื่อจัดรูปแบบวันที่
const formatDate = (dateString) => {
    try {
        return new Date(dateString).toLocaleString('en-GB', {
            dateStyle: 'short',
            timeStyle: 'short'
        });
    } catch (e) { return 'Invalid date'; }
};

// Helper เพื่อเลือกไอคอนและสีตามสถานะ
const getStatusProps = (status) => {
    switch (status) {
        case 'Completed':
            return { icon: <CheckCircle className="w-5 h-5 text-green-500" />, color: 'text-green-700 bg-green-100' };
        case 'Cooking':
            return { icon: <CookingPot className="w-5 h-5 text-blue-500" />, color: 'text-blue-700 bg-blue-100' };
        case 'Cancelled':
            return { icon: <XCircle className="w-5 h-5 text-red-500" />, color: 'text-red-700 bg-red-100' };
        case 'Pending':
        default:
            return { icon: <Clock className="w-5 h-5 text-gray-500" />, color: 'text-gray-700 bg-gray-100' };
    }
};

export default function ManageOrdersPage() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [updatingId, setUpdatingId] = useState(null); // State สำหรับเก็บ ID ของออเดอร์ที่กำลังอัปเดต

    // ฟังก์ชันดึงข้อมูลออเดอร์
    const fetchOrders = async () => {
        setLoading(true); setError(null);
        try {
            const res = await fetch("/api/manage/orders", { cache: 'no-store' });
            if (!res.ok) {
                const data = await res.json();
                throw new Error(data.message || "Failed to fetch orders.");
            }
            const data = await res.json();
            setOrders(data.orders || []);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    // ดึงข้อมูลตอนเริ่มโหลดหน้า
    useEffect(() => {
        fetchOrders();
    }, []);

    // ฟังก์ชันสำหรับอัปเดตสถานะ
    const handleUpdateStatus = async (orderId, newStatus) => {
        if (updatingId) return; // ป้องกันการคลิกซ้ำ
        setUpdatingId(orderId); 
        try {
            const res = await fetch(`/api/manage/orders/${orderId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: newStatus }),
            });
            if (!res.ok) {
                const data = await res.json();
                throw new Error(data.message || "Failed to update status.");
            }
            // อัปเดต state ในหน้าเว็บทันที
            setOrders(prevOrders =>
                prevOrders.map(order =>
                    order.OrderCart_Id === orderId ? { ...order, status: newStatus } : order
                )
            );
        } catch (err) {
            alert(`Error: ${err.message}`); 
        } finally {
            setUpdatingId(null);
        }
    };

    return (
        <div className="min-h-screen bg-white">
            <Navbar />
            <main className="max-w-6xl mx-auto py-8 px-4">
                <button
                    onClick={() => window.history.back()}
                    className="mb-6 inline-flex items-center gap-2 text-gray-600 hover:text-gray-900"
                >
                    <ArrowLeftIcon className="w-5 h-5" /> Back to Overview
                </button>
                <h1 className="text-2xl font-semibold decoration-black/80 decoration-2 mb-5 flex items-center gap-2">
            < MdManageHistory className="w-7 h-7" />
            <span>Order Management</span>
          </h1>
                {loading && (
                    <div className="flex justify-center items-center py-10">
                        <Loader2 className="w-8 h-8 text-gray-400 animate-spin" />
                    </div>
                )}
                {error && <p className="text-red-500">{error}</p>}

                {!loading && !error && (
                    <div className="space-y-4">
                        {orders.length === 0 ? (
                            <p className="text-gray-500">No orders found.</p>
                        ) : (
                            orders.map(order => {
                                const statusProps = getStatusProps(order.status);
                                const isUpdating = updatingId === order.OrderCart_Id;
                                
                                return (
                                    <div key={order.OrderCart_Id} className="bg-gray-100 p-4 rounded-lg shadow-sm">
                                        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2">
                                            <div>
                                                <h3 className="font-bold">Order ID: {order.OrderCart_Id}</h3>
                                                <p className="text-sm text-gray-600">Customer: {order.customerName}</p>
                                                <p className="text-sm text-gray-600">Date: {formatDate(order.created_at)}</p>
                                            </div>
                                            <div className="flex-shrink-0">
                                                <p className="font-bold text-lg text-right">฿{Number(order.total_amount).toFixed(2)}</p>
                                                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium ${statusProps.color}`}>
                                                    {statusProps.icon}
                                                    {order.status}
                                                </span>
                                            </div>
                                        </div>
                                        
                                        {/* ปุ่มสำหรับเปลี่ยนสถานะ */}
                                        <div className="mt-4 pt-4 border-t border-gray-200 flex flex-wrap gap-2">
                                            <button
                                                onClick={() => handleUpdateStatus(order.OrderCart_Id, 'Cooking')}
                                                disabled={isUpdating || order.status === 'Cooking' || order.status === 'Completed'}
                                                className="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600 disabled:opacity-50"
                                            >
                                                {isUpdating ? <Loader2 className="w-4 h-4 animate-spin"/> : 'Start Cooking'}
                                            </button>
                                            <button
                                                onClick={() => handleUpdateStatus(order.OrderCart_Id, 'Completed')}
                                                disabled={isUpdating || order.status === 'Completed'}
                                                className="bg-green-500 text-white px-3 py-1 rounded text-sm hover:bg-green-600 disabled:opacity-50"
                                            >
                                                {isUpdating ? <Loader2 className="w-4 h-4 animate-spin"/> : 'Mark as Completed'}
                                            </button>
                                            <button
                                                onClick={() => handleUpdateStatus(order.OrderCart_Id, 'Cancelled')}
                                                disabled={isUpdating || order.status === 'Cancelled' || order.status === 'Completed'}
                                                className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600 disabled:opacity-50"
                                            >
                                                {isUpdating ? <Loader2 className="w-4 h-4 animate-spin"/> : 'Cancel Order'}
                                            </button>
                                        </div>
                                    </div>
                                );
                            })
                        )}
                    </div>
                )}
            </main>
        </div>
    );
}