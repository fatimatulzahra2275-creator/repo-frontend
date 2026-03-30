import { NextRequest, NextResponse } from "next/server"

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/orders/${id}`
    )

    if (!res.ok) {
      return NextResponse.json({ error: "Failed to fetch order" }, { status: 500 })
    }

    const data = await res.json()

    return NextResponse.json(data)
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 })
  }
}