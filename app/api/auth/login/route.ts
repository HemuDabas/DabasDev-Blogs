import { loginWithJWT } from "@/lib/auth";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { username, password } = await request.json();

    if (
      username?.trim() === "Kuldeep Dabas" && 
      password?.trim() === "Godofwar@2416"
    ) {
      await loginWithJWT();
      return NextResponse.json({ success: true, message: "Logged in successfully" }, { status: 200 });
    }

    return NextResponse.json({ success: false, message: "Invalid credentials" }, { status: 401 });
  } catch (error) {
    return NextResponse.json({ success: false, message: "Internal server error" }, { status: 500 });
  }
}
