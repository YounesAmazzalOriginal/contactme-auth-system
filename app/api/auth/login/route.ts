import { NextResponse } from "next/server";
import pool from "@/lib/db";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";

export async function POST(request: Request) {
    try {
        const data = await request.json();
        const username = data.username;
        const password = data.password;

        if (!username || !password) {
            return NextResponse.json(
                { message: "Username and password are required" },
                { status: 400 },
            )
        }

        // Find user
        const result = await pool.query(
            "SELECT * FROM users WHERE username = $1",
            [username]
        )
        
        // if we don't find a user we return [] (length == 0)
        if (result.rows.length === 0) {
            return NextResponse.json(
                { message: "Invalid username or password" },
                { status: 401 }
            )
        }

        // Get hash hpassword
        const user = result.rows[0];
        const passwordHash = user.password_hash;

        // Compare passwords
        const isPasswordValid = await bcrypt.compare(
            password,
            passwordHash
        )
        if (!isPasswordValid) {
            return NextResponse.json(
                { message: "Invalid username or password" },
                { status: 401 }
            );
        }
        
        // Create username cookie
        const cookieStore = await cookies();

        cookieStore.set("username", username, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
        });

        return NextResponse.json(
            { message: "Login successful" },
            { status: 200 }
        );
    }
    catch (error) {
        console.error(error);

        return NextResponse.json(
            { message: "Something went wrong" },
            { status: 500}
        );
    }
}