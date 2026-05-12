import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api/api";
import LoadingSpinner from "../components/LoadingSpinner";
import ThumbnailCard from "../components/ThumbnailCard";

const features = [
  {
    title: "Fast AI generation",
    description: "Turn text prompts into polished thumbnail designs in seconds.",
    icon: "⚡"
  },
  {
    title: "Styled for creators",
    description: "High-contrast layouts for YouTube, Twitch, podcasts and social posts.",
    icon: "🎨"
  },
  {
    title: "Community inspiration",
    description: "See what other creators are making and reuse trending ideas.",
    icon: "🌐"
  },
  {
    title: "Download-ready",
    description: "Export sharp thumbnails instantly with one-click download support.",
    icon: "⬇️"
  }
];

export default function Home() {
  const navigate = useNavigate();
  const [community, setCommunity] = useState([]);
  const [trendingIdeas, setTrendingIdeas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCommunity = async () => {
      try {
        const data = await api.getCommunityFeed();
        setCommunity(data.thumbnails.slice(0, 3));
        setTrendingIdeas(data.trendingIdeas.slice(0, 5));
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchCommunity();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white overflow-hidden">
      <section className="relative px-6 py-20 sm:px-8 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-10 items-center">
            <div className="space-y-6">
              <span className="inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.35em] text-brand-pink">
                AI thumbnail studio
              </span>
              <h1 className="max-w-3xl text-5xl font-black leading-tight tracking-[-0.04em] text-white sm:text-6xl">
                Create stunning thumbnails for YouTube, podcasts, and socials with AI.
              </h1>
              <p className="max-w-2xl text-base text-slate-300 sm:text-lg">
                Write a prompt, choose a style, and generate a professional thumbnail in seconds. Built for creators who want bold visuals without the design headache.
              </p>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => navigate("/generate")}
                  className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-brand-pink to-brand-purple px-7 py-3 text-sm font-semibold text-white shadow-glow transition hover:scale-[1.02]"
                >
                  Generate Now
                </button>
                <button
                  onClick={() => navigate("/community")}
                  className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-7 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  View Community
                </button>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-3xl border border-white/10 bg-white/5 px-5 py-4 text-sm">
                  <p className="text-3xl font-bold text-white">3</p>
                  <p className="text-slate-400">Preview thumbnails</p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/5 px-5 py-4 text-sm">
                  <p className="text-3xl font-bold text-white">24/7</p>
                  <p className="text-slate-400">AI-powered creation</p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/5 px-5 py-4 text-sm">
                  <p className="text-3xl font-bold text-white">100+</p>
                  <p className="text-slate-400">Trending ideas</p>
                </div>
              </div>
            </div>

            <div className="relative rounded-[40px] border border-white/10 bg-white/5 p-6 shadow-glow backdrop-blur-xl">
              <div className="rounded-[32px] bg-slate-950 p-6 shadow-[0_20px_80px_rgba(0,0,0,0.45)]">
                <p className="text-sm uppercase tracking-[0.35em] text-brand-cyan">Sneak peek</p>
                <h2 className="mt-4 text-3xl font-black text-white">Live community thumbnails</h2>
                <p className="mt-3 text-slate-400">Browse the latest public thumbnails created by Thumblify users.</p>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {loading ? (
                    <div className="col-span-full">
                      <LoadingSpinner text="Loading preview..." />
                    </div>
                  ) : community.length ? (
                    community.map((item) => (
                      <div key={item._id} className="overflow-hidden rounded-3xl bg-slate-900/90 p-4">
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          className="h-40 w-full rounded-3xl object-cover"
                        />
                        <div className="mt-4 space-y-2">
                          <p className="text-sm uppercase tracking-[0.3em] text-slate-400">{item.style}</p>
                          <h3 className="text-lg font-semibold text-white line-clamp-1">{item.title}</h3>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="rounded-3xl bg-slate-900/80 p-6 text-center text-slate-400">
                      No community thumbnails are available right now.
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative px-6 py-20 sm:px-8 lg:px-16 bg-slate-950/70">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="text-sm uppercase tracking-[0.35em] text-brand-pink">Why creators choose Thumblify</p>
            <h2 className="mt-4 text-4xl font-black text-white sm:text-5xl">Built for fast, scroll-stopping thumbnails.</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {features.map((feature) => (
              <div key={feature.title} className="glass-card rounded-3xl border border-white/10 p-8 text-white">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/5 text-2xl">
                  {feature.icon}
                </div>
                <h3 className="mt-6 text-xl font-semibold text-white">{feature.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative px-6 py-20 sm:px-8 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 grid gap-6 lg:grid-cols-[0.9fr,1.1fr]">
            <div className="glass-card rounded-[32px] p-8">
              <p className="text-sm uppercase tracking-[0.35em] text-brand-cyan">Trending ideas</p>
              <h2 className="mt-4 text-4xl font-black text-white">Inspiration from the community</h2>
              <p className="mt-4 text-slate-300">
                Use these prompts as a starting point for your next thumbnail. They are updated from public creations so you always stay on-trend.
              </p>
              <div className="mt-8 space-y-3">
                {loading ? (
                  <LoadingSpinner text="Loading ideas..." />
                ) : trendingIdeas.length ? (
                  trendingIdeas.map((idea) => (
                    <div key={idea} className="rounded-3xl border border-white/10 bg-white/5 px-5 py-4 text-slate-200">
                      {idea}
                    </div>
                  ))
                ) : (
                  <p className="text-slate-400">No trending ideas available right now.</p>
                )}
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {loading ? (
                <div className="col-span-full rounded-[32px] border border-white/10 bg-white/5 p-8">
                  <LoadingSpinner text="Loading community thumbnails..." />
                </div>
              ) : community.length ? (
                community.map((item) => (
                  <ThumbnailCard key={item._id} item={item} showAuthor />
                ))
              ) : (
                <div className="col-span-full rounded-[32px] border border-white/10 bg-white/5 p-8 text-center text-slate-400">
                  There are no community thumbnails to preview yet.
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="relative px-6 py-20 sm:px-8 lg:px-16 bg-slate-950/90">
        <div className="mx-auto max-w-6xl rounded-[40px] border border-white/10 bg-white/5 p-10 text-center shadow-[0_0_120px_rgba(0,0,0,0.3)]">
          <p className="text-sm uppercase tracking-[0.35em] text-brand-pink">Start creating</p>
          <h2 className="mt-4 text-4xl font-black text-white sm:text-5xl">Launch your next thumbnail in minutes.</h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-300">
            Jump into the generate studio, pick a look, and let Thumblify handle the creative work.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <button
              onClick={() => navigate("/generate")}
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-brand-pink to-brand-purple px-8 py-3 text-sm font-semibold text-white shadow-glow transition hover:scale-[1.02]"
            >
              Generate Your First Thumbnail
            </button>
            <button
              onClick={() => navigate("/community")}
              className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-8 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Explore Public Designs
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
