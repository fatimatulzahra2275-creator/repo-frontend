'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { getCurrentUser } from '@/app/lib/auth'
import { Order } from '@/app/types/order'
import OrderTable from '@/app/components/OrderTable'
import Navbar from '@/app/components/Navbar'

interface OrdersClientProps {
  initialOrders: Order[]
}

export default function OrdersClient({ initialOrders }: OrdersClientProps) {
  const router = useRouter()
  const [orders, setOrders] = useState<Order[]>(initialOrders)
  const [filteredOrders, setFilteredOrders] = useState<Order[]>(initialOrders)
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [decisionFilter, setDecisionFilter] = useState<string>('all')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const filtered = orders.filter(order => {
      const statusMatch = statusFilter === 'all' || order.status === statusFilter
      const decisionMatch = decisionFilter === 'all' || order.decision === decisionFilter
      return statusMatch && decisionMatch
    })
    setFilteredOrders(filtered)
  }, [orders, statusFilter, decisionFilter])

  const fetchOrders = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch('/api/orders')
      if (!response.ok) {
        throw new Error('Failed to fetch orders')
      }
      const data = await response.json()
      setOrders(data || [])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  const handleRefresh = async () => {
    await fetchOrders()
  }

  useEffect(() => {
    const currentUser = getCurrentUser()
    if (!currentUser) {
      router.push('/login')
      return
    }

    if (orders.length === 0) {
      fetchOrders()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (error) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="bg-red-50 border border-red-200 rounded-xl p-6">
            <h2 className="text-red-800 font-semibold mb-2">Error Loading Orders</h2>
            <p className="text-red-700 mb-4">{error}</p>
            <button
              onClick={handleRefresh}
              className="bg-red-500 hover:bg-red-600 text-white font-normal px-4 py-2 rounded-xl transition-colors"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-6 py-6">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-semibold text-[#0B1F3A]">Orders Dashboard</h1>
            <button
              onClick={handleRefresh}
              disabled={loading}
              className="bg-[#0B1F3A] hover:opacity-90 disabled:bg-gray-400 text-white font-normal px-4 py-2 rounded-xl transition-all duration-200 flex items-center gap-2"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Refreshing...
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5M4 4h5m-9-4v5m4-4H4" />
                  </svg>
                  Refresh
                </>
              )}
            </button>
          </div>
          
          {/* Filters */}
          <div className="flex gap-6 mb-6">
            <div className="flex-1">
              <label htmlFor="status-filter" className="block text-sm font-normal text-[#64748B] mb-2">
                Status
              </label>
              <select
                id="status-filter"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0B1F3A] bg-white text-sm"
              >
                <option value="all">All Statuses</option>
                <option value="pending">Pending</option>
                <option value="verification_pending">Verification Pending</option>
                <option value="approved">Approved</option>
                <option value="cancelled">Cancelled</option>
                <option value="failed">Failed</option>
              </select>
            </div>
            
            <div className="flex-1">
              <label htmlFor="decision-filter" className="block text-sm font-normal text-[#64748B] mb-2">
                Decision
              </label>
              <select
                id="decision-filter"
                value={decisionFilter}
                onChange={(e) => setDecisionFilter(e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0B1F3A] bg-white text-sm"
              >
                <option value="all">All Decisions</option>
                <option value="Ship">Ship</option>
                <option value="Hold">Hold</option>
                <option value="Reconfirm">Reconfirm</option>
                <option value="Cancel">Cancel</option>
              </select>
            </div>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="inline-flex items-center gap-2">
                <div className="w-5 h-5 border-2 border-[#0B1F3A] border-t-transparent rounded-full animate-spin"></div>
                <p className="text-[#64748B]">Loading orders...</p>
              </div>
            </div>
          ) : (
            <OrderTable orders={filteredOrders} />
          )}
        </div>
      </main>
    </div>
  )
}
