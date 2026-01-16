import { NextRequest, NextResponse } from "next/server";
import { saveLink, getShortUrl } from "@/lib/storage";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { url } = body;

    if (!url) {
      return NextResponse.json(
        { error: "URL is required" },
        { status: 400 }
      );
    }

    // 验证URL格式
    try {
      new URL(url);
    } catch {
      return NextResponse.json(
        { error: "Invalid URL format" },
        { status: 400 }
      );
    }

    const code = await saveLink(url);
    const shortUrl = getShortUrl(code);

    return NextResponse.json({ shortUrl, code });
  } catch (error) {
    console.error("Error creating short link:", error);
    return NextResponse.json(
      { error: "Failed to create short link" },
      { status: 500 }
    );
  }
}
