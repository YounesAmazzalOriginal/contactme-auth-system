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

        // Hash
        const passwordHash = await bcrypt.hash(password, 10);

        await pool.query(
            "INSERT INTO users (username, password_hash) VALUES ($1, $2)",
            [username, passwordHash]
        );

        // create cookie
        const cookieStore = await cookies();
        cookieStore.set("username", username, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
        });

        return NextResponse.json(
            { message: "Account created successfully" },
            { status: 201 }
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