export async function getOrders() {
  const res = await fetch('/api/orders', {
    cache: 'no-store',
  })

  if (!res.ok) throw new Error('Failed to fetch')

  return res.json()
}