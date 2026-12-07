import { NextRequest, NextResponse } from "next/server";
import { supa } from "../../../lib/storage";
export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get("code");
  const origin = process.env.APP_URL || req.nextUrl.origin;
  if (code) {
    const { error } = await (await supa()).auth.exchangeCodeForSession(code);
    if (!error)
      return NextResponse.redirect(
        new URL(
          req.nextUrl.searchParams.get("recovery") ? "/?mode=reset" : "/learn",
          origin,
        ),
      );
  }
  return NextResponse.redirect(new URL("/?mode=invalid", origin));
}
