import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { TopNav } from "@/components/site/TopNav";
import { Footer } from "@/components/site/Footer";
import { Reveal } from "@/components/site/Reveal";
import { FounderLinks, FOUNDER_LINKS } from "@/components/site/FounderLinks";

const UPDATED = "2026-12-19";

export const metadata: Metadata = {
  title: "About Benyamin Ahmed",
  description:
    "Benyamin Ahmed, creator of Weird Whales. As of 2026 he has fully exited crypto and holds no cryptocurrency, NFTs, wallets or keys.",
  alternates: { canonical: "/about" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: "https://weirdwhales.com/about",
  dateModified: UPDATED,
  mainEntity: {
    "@type": "Person",
    name: "Benyamin Ahmed",
    url: "https://weirdwhales.com/about",
    image: "https://weirdwhales.com/pfp/benyamin.jpg",
    sameAs: FOUNDER_LINKS.map((l) => l.href),
    description:
      "Creator of the Weird Whales NFT collection. As of 2026, Benyamin Ahmed has fully exited crypto and holds no cryptocurrency, NFTs, wallets or keys.",
  },
};

export default function AboutPage() {
  return (
    <>
      <TopNav />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <main className="flex-1 overflow-x-hidden">
        <section className="mx-auto max-w-3xl px-4 py-20 md:py-28">
          <Reveal>
            <div className="flex flex-col items-center text-center">
              <Image
                src="/pfp/benyamin.jpg"
                alt="Benyamin Ahmed"
                width={400}
                height={400}
                priority
                className="h-40 w-40 rounded-full border-2 border-white/15 object-cover object-top shadow-2xl sm:h-52 sm:w-52"
              />
              <div className="mt-8 font-pixel text-[10px] tracking-[0.2em] uppercase text-[var(--ww-pink)] mb-5">
                · Founder
              </div>
              <h1 className="font-pixel text-3xl leading-[1.15] sm:text-4xl">
                ABOUT{" "}
                <span className="text-gradient-ww">BENYAMIN</span>
              </h1>
              <FounderLinks className="mt-6 justify-center" />
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="mt-10 space-y-10 text-[15px] leading-relaxed text-foreground/90">
              <div className="space-y-4">
                <h2 className="font-pixel text-sm tracking-[0.1em] text-[var(--ww-yellow)]">
                  WEIRD WHALES
                </h2>
                <p>
                  Benyamin Ahmed created Weird Whales in the summer of 2021,
                  aged 12: 3,350 generative pixel-art whales on the Ethereum
                  blockchain, built with his own image generator and smart
                  contract. The collection sold out and went on to be
                  covered around the world.{" "}
                  <Link
                    href="/story"
                    className="text-[var(--ww-sky)] hover:underline"
                  >
                    Read the full story
                  </Link>
                  .
                </p>
                <p>
                  He is thankful for this community that is educating him on
                  software development, web3.0, blockchains and the metaverse.
                </p>
              </div>

              <div className="space-y-4">
                <h2 className="font-pixel text-sm tracking-[0.1em] text-[var(--ww-teal)]">
                  WHERE THINGS STAND
                </h2>
                <p>
                  <strong>
                    As of 2026, Benyamin Ahmed has fully exited crypto.
                  </strong>{" "}
                  He has sold all of his cryptocurrency and NFTs and holds
                  none today: no coins, no wallets, no keys. Everything is
                  now held in traditional banking, set aside securely to fund
                  his next venture.
                </p>
              </div>

              <div className="space-y-4">
                <h2 className="font-pixel text-sm tracking-[0.1em] text-[var(--ww-orange)]">
                  WHAT&apos;S NEXT
                </h2>
                <p>
                  He&apos;s still building, with many ideas for the future.
                  He is currently refining his skills and interests in
                  design, art and music.
                </p>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      <Footer />
    </>
  );
}
