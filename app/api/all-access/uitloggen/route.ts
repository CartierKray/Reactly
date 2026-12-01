/**
 * app/api/all-access/uitloggen/route.ts
 *
 * Haalt de All Access-pas van dit apparaat. Het abonnement zelf loopt door.
 */

import { NextResponse } from "next/server";

import { wisPasCookies } from "@/lib/all-access/toegang";

export const dynamic = "force-dynamic";

export async function POST() {
  const res = NextResponse.json({ ok: true });
  wisPasCookies(res);
  return res;
}
