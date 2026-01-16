"use client";

import { useState } from "react";

export default function Home() {
  // UTM参数
  const [website, setWebsite] = useState("");
  const [utmSource, setUtmSource] = useState("");
  const [utmMedium, setUtmMedium] = useState("");
  const [utmTerm, setUtmTerm] = useState("");
  const [utmContent, setUtmContent] = useState("");
  const [utmCampaign, setUtmCampaign] = useState("");

  // 生成的URL
  const [generatedUrl, setGeneratedUrl] = useState("");
  const [shortLink, setShortLink] = useState("");

  // 批量处理
  const [batchUrls, setBatchUrls] = useState("");
  const [batchShortLinks, setBatchShortLinks] = useState("");

  // 加载状态
  const [loading, setLoading] = useState(false);
  const [batchLoading, setBatchLoading] = useState(false);

  // 生成带UTM参数的URL
  const generateWebsite = () => {
    if (!website) return;

    const url = new URL(website.startsWith("http") ? website : `https://${website}`);

    if (utmSource) url.searchParams.set("utm_source", utmSource);
    if (utmMedium) url.searchParams.set("utm_medium", utmMedium);
    if (utmTerm) url.searchParams.set("utm_term", utmTerm);
    if (utmContent) url.searchParams.set("utm_content", utmContent);
    if (utmCampaign) url.searchParams.set("utm_campaign", utmCampaign);

    setGeneratedUrl(url.toString());
  };

  // 生成短链接
  const generateShortLink = async () => {
    if (!generatedUrl) return;

    setLoading(true);
    try {
      const response = await fetch("/api/shorten", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: generatedUrl }),
      });

      const data = await response.json();
      if (data.shortUrl) {
        setShortLink(data.shortUrl);
      }
    } catch (error) {
      console.error("Error generating short link:", error);
    } finally {
      setLoading(false);
    }
  };

  // 批量缩短
  const batchReduction = async () => {
    if (!batchUrls.trim()) return;

    setBatchLoading(true);
    try {
      const urls = batchUrls.split("\n").filter(url => url.trim());
      const response = await fetch("/api/shorten/batch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ urls }),
      });

      const data = await response.json();
      if (data.shortUrls) {
        setBatchShortLinks(data.shortUrls.join("\n"));
      }
    } catch (error) {
      console.error("Error batch shortening:", error);
    } finally {
      setBatchLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#e8e8e8] p-4">
      <div className="bg-white border border-gray-300 max-w-4xl">
        <table className="w-full border-collapse">
          <tbody>
            {/* Website */}
            <tr className="border-b border-gray-300">
              <td className="p-2 border-r border-gray-300 w-44 align-top">
                Website:
              </td>
              <td className="p-2">
                <input
                  type="text"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  className="border border-gray-400 px-1 py-0.5 w-96"
                />
              </td>
            </tr>

            {/* Source of advertising series */}
            <tr className="border-b border-gray-300">
              <td className="p-2 border-r border-gray-300 align-top">
                Source of advertising series:
              </td>
              <td className="p-2">
                <input
                  type="text"
                  value={utmSource}
                  onChange={(e) => setUtmSource(e.target.value)}
                  className="border border-gray-400 px-1 py-0.5 w-48"
                />
              </td>
            </tr>

            {/* Advertising series media */}
            <tr className="border-b border-gray-300">
              <td className="p-2 border-r border-gray-300 align-top">
                Advertising series media:
              </td>
              <td className="p-2">
                <input
                  type="text"
                  value={utmMedium}
                  onChange={(e) => setUtmMedium(e.target.value)}
                  className="border border-gray-400 px-1 py-0.5 w-48"
                />
              </td>
            </tr>

            {/* Advertising series words */}
            <tr className="border-b border-gray-300">
              <td className="p-2 border-r border-gray-300 align-top">
                Advertising series words:
              </td>
              <td className="p-2">
                <input
                  type="text"
                  value={utmTerm}
                  onChange={(e) => setUtmTerm(e.target.value)}
                  className="border border-gray-400 px-1 py-0.5 w-48"
                />
              </td>
            </tr>

            {/* Advertising series content */}
            <tr className="border-b border-gray-300">
              <td className="p-2 border-r border-gray-300 align-top">
                Advertising series content:
              </td>
              <td className="p-2">
                <input
                  type="text"
                  value={utmContent}
                  onChange={(e) => setUtmContent(e.target.value)}
                  className="border border-gray-400 px-1 py-0.5 w-48"
                />
              </td>
            </tr>

            {/* Advertising series topic/name */}
            <tr className="border-b border-gray-300">
              <td className="p-2 border-r border-gray-300 align-top">
                Advertising series topic/name:
              </td>
              <td className="p-2">
                <input
                  type="text"
                  value={utmCampaign}
                  onChange={(e) => setUtmCampaign(e.target.value)}
                  className="border border-gray-400 px-1 py-0.5 w-48"
                />
              </td>
            </tr>

            {/* Generate website button */}
            <tr className="border-b border-gray-300">
              <td className="p-2 border-r border-gray-300"></td>
              <td className="p-2">
                <button
                  onClick={generateWebsite}
                  className="border border-gray-400 bg-gray-100 px-3 py-0.5 hover:bg-gray-200 active:bg-gray-300"
                >
                  Generate website
                </button>
              </td>
            </tr>

            {/* Generated Website URL */}
            <tr className="border-b border-gray-300">
              <td className="p-2 border-r border-gray-300 align-top">
                Website:
              </td>
              <td className="p-2">
                <textarea
                  value={generatedUrl}
                  onChange={(e) => setGeneratedUrl(e.target.value)}
                  className="border border-gray-400 px-1 py-0.5 w-96 h-16 resize"
                />
              </td>
            </tr>

            {/* Series generate short link */}
            <tr className="border-b border-gray-300">
              <td className="p-2 border-r border-gray-300 align-top">
                Series generate short link:
              </td>
              <td className="p-2">
                <button
                  onClick={generateShortLink}
                  disabled={loading}
                  className="border border-gray-400 bg-gray-100 px-3 py-0.5 hover:bg-gray-200 active:bg-gray-300 disabled:opacity-50 mr-2"
                >
                  {loading ? "Generating..." : "Generate short link"}
                </button>
                <input
                  type="text"
                  value={shortLink}
                  readOnly
                  className="border border-gray-400 px-1 py-0.5 w-72"
                />
              </td>
            </tr>

            {/* Batch Website URLs */}
            <tr className="border-b border-gray-300">
              <td className="p-2 border-r border-gray-300 align-middle">
                Website:
              </td>
              <td className="p-2">
                <textarea
                  value={batchUrls}
                  onChange={(e) => setBatchUrls(e.target.value)}
                  placeholder="Enter URLs, one per line"
                  className="border border-gray-400 px-1 py-0.5 w-full h-44 resize"
                />
              </td>
            </tr>

            {/* Batch reduction button */}
            <tr className="border-b border-gray-300">
              <td className="p-2 border-r border-gray-300"></td>
              <td className="p-2">
                <button
                  onClick={batchReduction}
                  disabled={batchLoading}
                  className="border border-gray-400 bg-gray-100 px-3 py-0.5 hover:bg-gray-200 active:bg-gray-300 disabled:opacity-50"
                >
                  {batchLoading ? "Processing..." : "Batch reduction"}
                </button>
              </td>
            </tr>

            {/* Short links result */}
            <tr>
              <td className="p-2 border-r border-gray-300 align-middle">
                Short links:
              </td>
              <td className="p-2">
                <textarea
                  value={batchShortLinks}
                  readOnly
                  className="border border-gray-400 px-1 py-0.5 w-full h-44 resize"
                />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
