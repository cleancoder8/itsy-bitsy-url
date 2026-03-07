import type { ReactNode } from "react";
import { ShortenForm } from "@/components/ShortenForm";
import { ShieldCheck, Zap, Globe } from "lucide-react";

export default function Home() {
  return (
    <main className="animated-gradient min-h-screen">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 py-6 max-w-7xl mx-auto">
        <div className="text-xl font-bold tracking-tight text-white">
          Itsy Bitsy
        </div>
        <a
          href="https://github.com/cleancoder8/itsy-bitsy-url"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-medium text-white/70 hover:text-white transition-colors"
        >
          GitHub
        </a>
      </nav>

      {/* Hero Section */}
      <section className="relative px-6 pt-20 pb-32 lg:pt-32 lg:pb-40 max-w-7xl mx-auto text-center">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 max-w-4xl mx-auto leading-tight">
          Make it{" "}
          <span className="text-white/60">itsy bitsy.</span>
        </h1>

        <p className="text-xl text-white/70 mb-12 max-w-2xl mx-auto leading-relaxed">
          Shorten any link instantly. No tracking, no ads — just your URL,
          smaller.
        </p>

        <ShortenForm />
      </section>

      {/* Features */}
      <section className="px-6 py-24 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon={<Zap className="w-6 h-6 text-yellow-300" />}
              title="Lightning Fast"
              description="Powered by Vercel Edge Network and KV for millisecond redirects worldwide."
            />
            <FeatureCard
              icon={<ShieldCheck className="w-6 h-6 text-emerald-300" />}
              title="Secure & Reliable"
              description="Generated using UUID v4 and cryptographically secure encoding."
            />
            <FeatureCard
              icon={<Globe className="w-6 h-6 text-sky-300" />}
              title="Global Scale"
              description="Built on serverless infrastructure that scales automatically with your traffic."
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-12 text-center text-white/40 text-sm border-t border-white/10">
        <p>© {new Date().getFullYear()} ItsyBitsy URL. Open source.</p>
      </footer>
    </main>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="flex flex-col items-start gap-4 p-6 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/15 transition-colors">
      <div className="p-3 bg-white/10 rounded-xl border border-white/20">
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-white">{title}</h3>
      <p className="text-white/70 leading-relaxed">{description}</p>
    </div>
  );
}
