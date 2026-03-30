import OrdersClient from './OrdersClient'
import { getOrders } from '@/app/lib/api'

async function fetchOrdersFromBackend() {
  try {
    const orders = await getOrders()
    return orders || []
  } catch {
    // Backend unavailable - return empty orders
    // Data will be fetched client-side if needed
    return []
  }
}

export default async function OrdersPage() {
  const orders = await fetchOrdersFromBackend()

  return <OrdersClient initialOrders={orders} />
}