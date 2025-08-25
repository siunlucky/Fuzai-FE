"use server"
import { NextResponse } from "next/server"

export async function POST(req: Request) {
  const body = await req.json()

  const request = await fetch(`${process.env.API_URL}/v1/auth/login/google`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    credentials: 'include',
  })

  const data = await request.json()

  const authHeader = request.headers.get('Authorization');
  const cookie = request.headers.get('set-cookie');

  const response = NextResponse.json(data, { status: request.status });
  
  if (cookie) response.headers.set('set-cookie', cookie);
  if (authHeader) response.headers.set('x-access-token', authHeader);

  return response
}
