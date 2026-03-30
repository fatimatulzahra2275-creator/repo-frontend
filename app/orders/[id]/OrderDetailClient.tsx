'use client'

import { useState } from 'react'
import { Order } from '@/app/types/order'
import DecisionBadge from '@/app/components/DecisionBadge'
import ActionButtons from '@/app/components/ActionButtons'
import Navbar from '@/app/components/Navbar'

export default function OrderDetailClient({ order: initialOrder }: { order: Order }) {
  const [order, setOrder] = useState(initialOrder)
  const [loading, setLoading] = useState(false)

  const handleApprove = async () => {
    setLoading(true)
    try {
      const res = await fetch(`/api/orders/${order.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'approved_manual' })
      })
      
      if (res.ok) {
        setOrder(prev => ({ ...prev, status: 'approved' }))
      }
    } catch (error) {
      console.error('Failed to approve order:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCancel = async () => {
    setLoading(true)
    try {
      const res = await fetch(`/api/orders/${order.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'cancelled_manual' })
      })
      
      if (res.ok) {
        setOrder(prev => ({ ...prev, status: 'cancelled' }))
      }
    } catch (error) {
      console.error('Failed to cancel order:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleRetry = async () => {
    setLoading(true)
    try {
      const res = await fetch(`/api/retry`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ order_id: order.id })
      })
      
      if (res.ok) {
        setOrder(prev => ({ ...prev, status: 'verification_pending' }))
      }
    } catch (error) {
      console.error('Failed to retry order:', error)
    } finally {
      setLoading(false)
    }
  }

  const getStatusBadge = (status: string) => {
    const statusColors: Record<string, string> = {
      pending: 'bg-gray-100 text-gray-800',
      verification_pending: 'bg-yellow-100 text-yellow-800',
      approved: 'bg-green-100 text-green-800',
      cancelled: 'bg-red-100 text-red-800',
      failed: 'bg-red-100 text-red-800',
    }
    
    return (
      <span className={`px-4 py-2 rounded-full text-sm font-medium ${statusColors[status] || 'bg-gray-100 text-gray-800'}`}>
        {status.replace('_', ' ')}
      </span>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-6 py-6">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="mb-6">
            <h1 className="text-2xl font-semibold text-[#0B1F3A] mb-2">Order Details</h1>
            <div className="text-sm text-[#64748B]">Order ID: #{order.id}</div>
          </div>
          
          {/* Top Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="text-center bg-gray-50 p-6 rounded-xl">
              <p className="text-sm font-normal text-[#64748B] mb-3">Risk Score</p>
              <p className="text-5xl font-semibold text-[#0B1F3A]">{order.risk_score}%</p>
            </div>
            
            <div className="text-center bg-gray-50 p-6 rounded-xl">
              <p className="text-sm font-normal text-[#64748B] mb-3">Decision</p>
              <DecisionBadge decision={order.decision} />
            </div>
            
            <div className="text-center bg-gray-50 p-6 rounded-xl">
              <p className="text-sm font-normal text-[#64748B] mb-3">Status</p>
              {getStatusBadge(order.status || 'pending')}
            </div>
          </div>

          {/* Order Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="bg-gray-50 p-6 rounded-xl">
              <p className="text-sm font-normal text-[#64748B] mb-2">City</p>
              <p className="font-normal text-[#0B1F3A]">{order.city}</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-xl">
              <p className="text-sm font-normal text-[#64748B] mb-2">Order Value</p>
              <p className="font-normal text-[#0B1F3A]">Rs {order.order_value?.toLocaleString()}</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-xl">
              <p className="text-sm font-normal text-[#64748B] mb-2">Suggested Courier</p>
              <p className="font-normal text-[#0B1F3A]">TCS</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-xl">
              <p className="text-sm font-normal text-[#64748B] mb-2">Created</p>
              <p className="font-normal text-[#0B1F3A]">
                {order.created_at ? new Date(order.created_at).toLocaleDateString() : 'N/A'}
              </p>
            </div>
          </div>

          {/* Reasons Section */}
          {order.reason && (
            <div className="mb-6">
              <div className="bg-white border border-gray-200 rounded-xl p-6">
                <h2 className="text-lg font-semibold text-[#0B1F3A] mb-4 flex items-center gap-2">
                  <span>🤔</span>
                  Why this decision?
                </h2>
                <ul className="space-y-3">
                  {Array.isArray(order.reason) ? 
                    order.reason.map((reason, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="text-[#00E5FF] text-lg">•</span>
                        <span className="text-[#64748B]">{reason}</span>
                      </li>
                    )) :
                    <li className="flex items-start gap-3">
                      <span className="text-[#00E5FF] text-lg">•</span>
                      <span className="text-[#64748B]">{order.reason}</span>
                    </li>
                  }
                </ul>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="bg-gray-50 rounded-xl p-6">
            <ActionButtons
              status={order.status}
              onApprove={handleApprove}
              onCancel={handleCancel}
              onRetry={handleRetry}
              loading={loading}
            />
          </div>
        </div>
      </main>
    </div>
  )
}
