import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const { customer_name, phone, city, order_value } = await request.json()
    
    if (!customer_name || !phone || !city || !order_value) {
      return NextResponse.json(
        { error: 'All fields are required: customer_name, phone, city, order_value' },
        { status: 400 }
      )
    }
    
    // Forward to your backend API
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/new-order`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        customer_name,
        phone,
        city,
        order_value
      })
    })
    
    if (!response.ok) {
      console.error('Backend new order failed:', response.statusText)
      return NextResponse.json(
        { error: 'Failed to create order' },
        { status: 500 }
      )
    }
    
    const order = await response.json()
    console.log(`Created new order ${order.id} via backend`)
    
    return NextResponse.json(order, { status: 201 })
  } catch (error) {
    console.error('New order error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
