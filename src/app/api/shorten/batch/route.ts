import { NextRequest, NextResponse } from "next/server";
import { saveLink, getShortUrl } from "@/lib/storage";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { urls } = body;

    if (!urls || !Array.isArray(urls) || urls.length === 0) {
      return NextResponse.json(
        { error: "URLs array is required" },
        { status: 400 }
      );
    }

    const shortUrls: string[] = [];

    for (const url of urls) {
      if (!url || typeof url !== "string") {
        shortUrls.push("Invalid URL");
        continue;
      }

      const trimmedUrl = url.trim();
      if (!trimmedUrl) {
        shortUrls.push("");
        continue;
      }

      // 验证URL格式
      try {
        new URL(trimmedUrl.startsWith("http") ? trimmedUrl : `https://${trimmedUrl}`);
        const finalUrl = trimmedUrl.startsWith("http") ? trimmedUrl : `https://${trimmedUrl}`;
        const code = await saveLink(finalUrl);
        shortUrls.push(getShortUrl(code));
      } catch {
        shortUrls.push("Invalid URL");
      }
    }

    return NextResponse.json({ shortUrls });
  } catch (error) {
    console.error("Error batch creating short links:", error);
    return NextResponse.json(
      { error: "Failed to create short links" },
      { status: 500 }
    );
  }
}
