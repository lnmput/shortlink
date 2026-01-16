import { redirect, notFound } from "next/navigation";
import { getLink } from "@/lib/storage";

interface PageProps {
  params: Promise<{ code: string }>;
}

export default async function RedirectPage({ params }: PageProps) {
  const { code } = await params;

  const url = await getLink(code);

  if (!url) {
    notFound();
  }

  redirect(url);
}
