import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const { order_id } = await request.json()
    
    if (!order_id) {
      return NextResponse.json({ error: 'Order ID is required' }, { status: 400 })
    }
    
    // Forward to your backend API
    const webhookResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/retry`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        order_id,
        action: 'retry'
      })
    })
    
    if (!webhookResponse.ok) {
      console.error('Backend retry failed:', webhookResponse.statusText)
      return NextResponse.json(
        { error: 'Failed to trigger retry workflow' },
        { status: 500 }
      )
    }
    
    console.log(`Retrying order ${order_id} via backend`)
    
    return NextResponse.json({ 
      success: true, 
      message: `Order ${order_id} has been queued for retry` 
    })
  } catch (error) {
    console.error('Retry error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}