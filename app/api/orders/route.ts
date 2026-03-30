import { NextResponse } from "next/server"

export async function GET() {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/orders`
    )

    if (!res.ok) {
      return NextResponse.json({ error: "Failed to fetch orders" }, { status: 500 })
    }

    const data = await res.json()

    return NextResponse.json(data)
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 })
  }
}