import { NextResponse } from "next/server";
import { UNIVERSAL_PARTS } from "@/data/universalParts";

/** Universal part families for `/universal-products`. */
export function GET() {
  return NextResponse.json(UNIVERSAL_PARTS);
}
