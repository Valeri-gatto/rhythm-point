"use server";
import crypto from "node:crypto";

export async function codeCheck(code: string): Promise<boolean> {
  return crypto.timingSafeEqual(Buffer.from(code), Buffer.from("000000"));
}
