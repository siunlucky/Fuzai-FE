"use server"
import { NextResponse } from "next/server"

export async function POST(req: Request) {
  const body = await req.json()

  const request = await fetch(`${process.env.API_URL}/v1/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })

  const data = await request.json()

  const response = NextResponse.json(data, { status: request.status });

  return response
}
