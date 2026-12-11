import { NextResponse } from "next/server";

export function verifyAdminPinHeader(request: Request): NextResponse | null {
  const expectedPin = process.env.NEXT_PUBLIC_ADMIN_PIN?.trim() || "";
  if (!expectedPin) {
    return NextResponse.json(
      { error: "Admin PIN is not configured on the server." },
      { status: 500 }
    );
  }

  const providedPin = request.headers.get("x-admin-pin")?.trim() || "";
  if (!providedPin || providedPin !== expectedPin) {
    return NextResponse.json(
      { error: "Unauthorized: Invalid or missing x-admin-pin header." },
      { status: 401 }
    );
  }

  return null;
}
