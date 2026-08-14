import { NextRequest, NextResponse } from "next/server";
import { links } from "@/lib/profile";
import { incrementClickCount } from "@/lib/clicks";

export async function GET(
  request: NextRequest,
  { params }: RouteContext<"/api/click/[id]">,
) {
  const { id } = await params;
  const link = links.find((item) => item.id === id);

  if (!link) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  await incrementClickCount(id);

  return NextResponse.redirect(link.url);
}
