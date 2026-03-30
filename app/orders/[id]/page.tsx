import { notFound } from 'next/navigation'
import { Order } from '@/app/types/order'
import OrderDetailClient from './OrderDetailClient'

async function getOrder(id: string): Promise<Order | null> {
  try {
    const res = await fetch(`/api/orders/${id}`, {
      cache: 'no-store'
    })
    
    if (!res.ok) {
      console.error('Failed to fetch order from backend:', res.statusText)
      return null
    }
    
    return await res.json()
  } catch (error) {
    console.error('Error fetching order:', error)
    return null
  }
}

export default async function OrderDetailPage({ params }: { params: { id: string } }) {
  const order = await getOrder(params.id)

  if (!order) {
    notFound()
  }

  return <OrderDetailClient order={order} />
}