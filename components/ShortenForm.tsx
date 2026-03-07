"use client";

import { useState } from "react";
import { Copy, ArrowRight, Loader2, Check } from "lucide-react";
import { twMerge } from "tailwind-merge";

export function ShortenForm() {
  const [url, setUrl] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    shortUrl: string;
    originalUrl: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);
  const [qrCopied, setQrCopied] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch("/api/shorten", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      setResult(data);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError(String(err));
      }
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = async () => {
    if (result?.shortUrl) {
      await navigator.clipboard.writeText(result.shortUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto">
      {/* Glass form card */}
      <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-2xl">
        <form onSubmit={handleSubmit}>
          <div className="flex flex-col gap-3">
            <input
              type="url"
              placeholder="Paste your long URL here..."
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              required
              className={twMerge(
                "w-full px-5 py-4 text-base bg-white/15 border border-white/20 rounded-xl outline-none transition-all duration-200",
                "placeholder:text-white/40 text-white",
                "focus:border-white/50 focus:ring-2 focus:ring-white/20",
                error ? "border-red-400/60 focus:border-red-400/80" : ""
              )}
            />
            <button
              type="submit"
              disabled={isLoading || !url}
              className={twMerge(
                "w-full py-4 rounded-xl font-semibold text-gray-900 bg-white transition-all duration-200",
                "hover:bg-white/90 hover:scale-[1.02] active:scale-[0.98]",
                "disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              )}
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Shortening…
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  Shorten <ArrowRight className="w-4 h-4" />
                </span>
              )}
            </button>
          </div>
          {error && (
            <p className="mt-3 text-sm text-red-300 ml-1 animate-in slide-in-from-top-1 fade-in">
              {error}
            </p>
          )}
        </form>
      </div>

      {/* Result card */}
      {result && (
        <div className="mt-4 p-6 bg-white/15 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl animate-in slide-in-from-bottom-4 fade-in">
          <div className="flex flex-col gap-3">
            <span className="text-xs font-semibold text-white/50 uppercase tracking-widest">
              Your Short Link
            </span>
            <div className="flex items-center gap-3">
              <a
                href={result.shortUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-2xl font-bold text-white hover:text-white/80 transition-colors truncate"
              >
                {result.shortUrl}
              </a>
              <button
                onClick={copyToClipboard}
                className="shrink-0 p-2 text-white/60 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                title="Copy to clipboard"
              >
                {copied ? (
                  <Check className="w-5 h-5 text-emerald-400" />
                ) : (
                  <Copy className="w-5 h-5" />
                )}
              </button>
            </div>
            <div className="text-sm text-white/40 truncate">
              Original: {result.originalUrl}
            </div>

            {/* QR Code section */}
            <div className="mt-3 pt-4 border-t border-white/10 flex flex-col md:flex-row items-start md:items-center gap-4">
              <img
                src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(
                  result.shortUrl
                )}`}
                alt="QR code"
                className="w-36 h-36 rounded-lg border border-white/20 bg-white p-1"
              />
              <div className="flex flex-col gap-2">
                <a
                  href={`https://api.qrserver.com/v1/create-qr-code/?size=600x600&data=${encodeURIComponent(
                    result.shortUrl
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-4 py-2 bg-white/15 border border-white/20 text-white text-sm rounded-lg hover:bg-white/25 transition-colors"
                >
                  Open QR (larger)
                </a>
                <div className="flex flex-row items-center gap-2">
                  <button
                    onClick={async () => {
                      try {
                        await navigator.clipboard.writeText(
                          `https://api.qrserver.com/v1/create-qr-code/?size=600x600&data=${encodeURIComponent(
                            result.shortUrl
                          )}`
                        );
                        setQrCopied(true);
                        setTimeout(() => setQrCopied(false), 2000);
                      } catch {
                        // ignore clipboard failures
                      }
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-white/15 border border-white/20 text-white text-sm rounded-lg hover:bg-white/25 transition-colors"
                  >
                    {qrCopied ? "Link copied" : "Copy QR link"}
                  </button>
                  <button
                    onClick={async () => {
                      const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=600x600&data=${encodeURIComponent(
                        result.shortUrl
                      )}`;
                      try {
                        const res = await fetch(qrUrl);
                        if (!res.ok) {
                          throw new Error(`Failed to fetch QR: ${res.status}`);
                        }
                        const blob = await res.blob();
                        const objectUrl = URL.createObjectURL(blob);
                        const a = document.createElement("a");
                        a.href = objectUrl;
                        a.download = "itsybitsy-qr.png";
                        document.body.appendChild(a);
                        a.click();
                        a.remove();
                        setTimeout(() => URL.revokeObjectURL(objectUrl), 5000);
                      } catch {
                        // ignore
                      }
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-white text-gray-900 text-sm font-semibold rounded-lg hover:bg-white/90 transition-colors"
                  >
                    Download QR
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
