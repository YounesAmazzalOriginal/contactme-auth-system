import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST(request: Request) {
  const cookieStore = await cookies();

  cookieStore.delete("username");

  return NextResponse.redirect(new URL("/login", request.url));
}