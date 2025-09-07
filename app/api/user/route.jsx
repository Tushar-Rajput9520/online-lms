import { NextResponse } from "next/server";
import { db } from "@/config/db";
import { usersTable } from "@/config/schema"; // ✅ fixed import
import { eq } from "drizzle-orm";

export async function POST(req) {
  const { email, name } = await req.json();

  // check if user already exists
  const users = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.email, email));

  if (users.length === 0) {
    // insert new user
    const result = await db
      .insert(usersTable)
      .values({ name, email })
      .returning();

    console.log(result);
    return NextResponse.json(result[0]);
  }

  return NextResponse.json(users[0]);
}
