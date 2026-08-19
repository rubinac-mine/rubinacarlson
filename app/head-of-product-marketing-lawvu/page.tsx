import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Rubina Carlson — your next Head of Product Marketing at LawVu.",
  description:
    "Rubina Carlson, your next Head of Product Marketing at LawVu. A B2B SaaS marketer who builds the pitch decks and the tools behind them, and who markets an AI-native platform to enterprise buyers every day.",
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
};

const EMAIL = "rubina.carlson@gmail.com";
const EMAIL_SUBJECT = "Head of Product Marketing - LawVu";
const MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent(EMAIL_SUBJECT)}`;
const CV_PATH = "/head-of-product-marketing-lawvu/Rubina-Carlson-CV.pdf";

export default function LawVuPage() {
  return (
    <main className="flex-1">
      {/* Header */}
      <header className="border-b border-navy/10 bg-cream/90 backdrop-blur sticky top-0 z-10">
        <div className="mx-auto max-w-5xl px-6 py-4 flex items-center justify-between gap-4">
          <span className="font-semibold tracking-tight text-navy">
            Rubina Carlson
          </span>
          <span className="hidden sm:inline text-sm text-navy/60">
            For LawVu
          </span>
          <a
            href={CV_PATH}
            className="text-sm font-medium text-crimson hover:underline underline-offset-4"
          >
            Download CV →
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-5xl px-6 pt-20 pb-16 sm:pt-28 sm:pb-20">
        <div className="grid gap-12 sm:gap-16 md:grid-cols-[1fr_auto] md:items-start">
          <div>
            <h1 className="text-6xl sm:text-8xl lg:text-9xl font-bold tracking-tight leading-[0.95] text-navy">
              Rubina Carlson.
            </h1>
            <p className="mt-8 text-2xl sm:text-3xl leading-snug text-navy">
              Your next Head of Product Marketing at LawVu.
              <br />
              <span className="text-navy/70">
                A B2B SaaS marketer who builds the pitch decks and the tools
                behind them, and who markets an AI-native platform to
                enterprise buyers every day.
              </span>
            </p>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-navy/80">
              At 90 Seconds I built 90Labs, a sales-enablement workspace with a
              Pitch Builder now in beta with the global sales team. For K-TIG I
              positioned a technical welding platform to a global industrial
              buyer and lifted leads 172% in three months, work HubSpot named
              Platform Excellence. I built the GTM Playbook that maps our market
              and content coverage against competitors. And I sit close to the
              enterprise procurement reality, the master services agreements and
              statements of work that come with selling to large, cautious
              buyers.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href={CV_PATH}
                className="inline-block bg-crimson text-cream px-6 py-3 rounded-md font-medium hover:bg-crimson-dark transition"
              >
                Download CV
              </a>
              <a
                href={MAILTO}
                className="inline-block border border-navy text-navy px-6 py-3 rounded-md font-medium hover:bg-navy hover:text-cream transition"
              >
                Email me
              </a>
            </div>
          </div>
          <div className="relative w-48 h-48 sm:w-64 sm:h-64 md:w-72 md:h-72 rounded-full overflow-hidden border-4 border-crimson/20 mx-auto md:mx-0 md:mt-4">
            <Image
              src="/rubina-portrait-square.jpg"
              alt="Rubina Carlson, smiling, in a black top and black fascinator."
              fill
              sizes="(max-width: 640px) 12rem, (max-width: 768px) 16rem, 18rem"
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* Section 2 — Why LawVu, why now */}
      <section className="bg-navy/[0.04] border-y border-navy/10">
        <div className="mx-auto max-w-3xl px-6 py-20 sm:py-24">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-navy mb-8">
            Why LawVu, why now.
          </h2>
          <div className="space-y-6 text-lg leading-relaxed text-navy/85">
            <p>
              The Head of Product Marketing role appeals to me because it
              matches the work I already do: research the market, customers and
              competitors and share what I find with the exec team, shape the
              category messaging that sets a product apart, build the pitch
              decks and demo talk tracks the sales team runs, and work with
              product leadership to validate what ships next.
            </p>
            <p>
              LawVu is building LegalOS, an AI-native platform for in-house
              legal teams. I market AI-enabled products today and I build with
              AI every day, so positioning a modern platform against legacy
              legal-tech is a story I know how to tell. My background is
              integrated marketing rather than a pure product-marketing title,
              which is exactly the profile the role invites, and product-
              adjacent work has run through all of it: launches, positioning,
              sales enablement, and close partnership with product leadership.
            </p>
            <p>
              I am looking for a full-time role with dedicated budgets and a
              culture that embraces innovation. LawVu offers that, and it
              supports the flexible working I need. I am an Australian citizen
              with automatic full working rights in New Zealand under the
              Trans-Tasman arrangement, and I work fully remote from Adelaide,
              so the practical side is simple.
            </p>
          </div>
        </div>
      </section>

      {/* Section 3 — Three pillars */}
      <section className="mx-auto max-w-5xl px-6 py-20 sm:py-24">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-navy mb-14 max-w-2xl">
          What I would bring to LawVu&apos;s product marketing.
        </h2>
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <h3 className="text-xl font-semibold mb-3 text-navy">
              Award-winning positioning.
            </h3>
            <p className="text-navy/80 leading-relaxed">
              Positioning a technical product for a demanding buyer is what I
              do. For K-TIG I took an advanced welding platform to a global
              industrial buyer, rebuilt the messaging and the funnel, and
              lifted leads 172% in three months. HubSpot named it Platform
              Excellence at the 2023 Impact Awards. At 90 Seconds I led a brand
              relaunch and a multilingual website launch, and I built the GTM
              Playbook that maps our market and content coverage against
              competitors, so positioning decisions start from evidence rather
              than opinion.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-3 text-navy">
              Proven sales enablement.
            </h3>
            <p className="text-navy/80 leading-relaxed">
              Working with sales on pitch decks, demo talk tracks and collateral
              is a core part of this role, and I already do it. I built 90Labs,
              a sales-enablement workspace hosting 29+ assets, with a Pitch
              Builder now in beta with the global sales team at 90 Seconds. At
              SeaLink I produced the sales enablement the business development
              team used to win and grow partnerships. I keep sales current on
              what is shipping and write the talk tracks that help them sell.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-3 text-navy">
              Innovative AI builder.
            </h3>
            <p className="text-navy/80 leading-relaxed">
              LawVu Engage and LegalOS are AI-native, and AI fluency is where I
              add something rare. I build with AI every day: 90Labs in Replit, a
              HubSpot Customer Agent now handling live customer queries, and a
              300+ page website migration run by a fleet of Anthropic-API
              agents. That means I can validate an AI product&apos;s roadmap
              with the product team, test messaging that reflects how the
              technology actually works, and position LawVu as the AI-native
              choice against legacy tools.
            </p>
          </div>
        </div>
      </section>

      {/* Section 3.5 — 90-day plan */}
      <section className="bg-navy/[0.04] border-y border-navy/10">
        <div className="mx-auto max-w-5xl px-6 py-20 sm:py-24">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-navy mb-3">
            What the first 90 days could look like.
          </h2>
          <p className="text-lg text-navy/70 mb-14 max-w-2xl">
            Written before knowing the internal context. Treat as direction,
            not commitment.
          </p>
          <div className="grid gap-12 md:grid-cols-3">
            <DayBlock
              range="Days 1 to 30"
              heading="Listen and learn."
              body="Spend the first month with the exec team, the product leaders behind LawVu Engage, the sales team I would enable, and the customers and analysts who shape how the market sees LawVu. Read the qualitative research already on file, sit in on sales calls and demos, and map the current messaging, positioning and competitive picture. Listen for where the category story is landing and where it is not. The first month is about earning context, not making changes."
            />
            <DayBlock
              range="Days 31 to 60"
              heading="Shape three plays."
              body="Pick three plays that compound. My first guesses, subject to what the research reveals: a sharpened category message that separates LawVu from legacy legal-tech, a refreshed pitch and demo talk track built with sales, and a customer-validation loop feeding the LawVu Engage roadmap. Each one stands up with a clear read on the market input behind it."
            />
            <DayBlock
              range="Days 61 to 90"
              heading="Ship and report."
              body="First category message live across sales and marketing foundations. First updated pitch deck and demo talk track in the field. First round of customer validations documented and shared with product leadership. First clean read into the CMO and exec team on what the market is telling us, with a plan for the next quarter."
            />
          </div>
        </div>
      </section>

      {/* Section 4 — My Best Results */}
      <section className="bg-navy text-cream">
        <div className="mx-auto max-w-5xl px-6 py-20 sm:py-24">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
            My Best Results.
          </h2>
          <p className="text-lg text-cream/70 mb-14 max-w-2xl">
            I&apos;m proud of these. Results that genuinely moved the needle.
          </p>
          <div className="grid gap-6 md:grid-cols-2">
            <ReceiptCard
              title="90Labs, a sales-enablement workspace I built"
              tagline="Pitch Builder in beta with the global sales team."
              body="The 90 Seconds sales team needed better tools to tell the product story. I built 90Labs in Replit, a workspace now hosting 29+ enablement assets, with a Pitch Builder in beta rollout with the global field team and early signals promising. Pitch decks, talk tracks and positioning collateral in one place, built by a marketer who codes."
            />
            <ReceiptCard
              title="172% lead lift for K-TIG"
              tagline="HubSpot Impact Award, Platform Excellence, 2023."
              body="K-TIG sell advanced welding technology to a global industrial buyer. I rebuilt the positioning and the HubSpot funnel across Marketing, Sales, Service and CMS, with 307 custom reports across 17 dashboards. Three months after launch, leads were up 172%. HubSpot named it Platform Excellence at the 2023 Impact Awards."
            />
            <ReceiptCard
              title="A GTM Playbook that maps the market"
              tagline="Competitive and market intelligence, automated."
              body="I built the GTM Playbook at 90 Seconds, an internal operations tool that integrates our CRM and SEMrush data to map the market, score content coverage and track where competitors are winning. Positioning and category decisions start from evidence, not opinion. Built with our VP of Product, who owned the engineering."
            />
            <ReceiptCard
              title="From zero to $5M in pipeline at 90 Seconds"
              tagline="Built a global demand engine in eighteen months."
              body="When I joined 90 Seconds, marketing had to rebuild the demand engine from scratch. Eighteen months later, $5M in opportunities sourced and influenced across inbound, paid, content, ABM and lifecycle, feeding a complex enterprise sales motion. The number is reported into the leadership team every cycle. Credit belongs to a small team punching above its weight."
            />
            <ReceiptCard
              title="300+ page website migration in weeks"
              tagline="AI-scored inventory and Anthropic-API agents."
              body="The 2026 90 Seconds website rebuild had 300+ legacy pages to migrate. The conventional path would have taken months. I built a fleet of Anthropic-API agents to crawl, classify, score and migrate the content automatically, with an AI-scored inventory guiding what stayed, what merged and what dropped. A multi-month migration compressed into a few weeks."
            />
            <ReceiptCard
              title="Digital Adelaide, 40 to 270 delegates"
              tagline="Nine years building South Australia&apos;s biggest marketing conference."
              body="I took on Digital Adelaide as a small community event for 40 marketers. Nine years later, it is South Australia&apos;s largest marketing conference, with over 270 delegates and a national speaker roster, hosted by directors who run it on top of their day jobs. The community and stakeholder work behind every other number on this page."
            />
          </div>
        </div>
      </section>

      {/* Section 4.5 — From the work */}
      <section className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-navy mb-3">
          From the work.
        </h2>
        <p className="text-lg text-navy/70 mb-14 max-w-2xl">
          A short visual tour of what I have shipped at 90 Seconds in the past
          year, plus the marketing community I have built in Adelaide over a
          decade.
        </p>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <Shot
            src="/work/90-seconds/90labs-pitch-builder-home.png"
            alt="The 90Labs Pitch Builder homepage."
            caption="90Labs Pitch Builder. A sales-enablement tool I built in Replit, now in beta with the global sales team. The heart of what this role does with sales."
          />
          <Shot
            src="/work/90-seconds/website-new.png"
            alt="The new 90 Seconds website, rebuilt in 2026."
            caption="The new 90 Seconds website. Rebuilt with Claude Code and Replit, with 300+ legacy pages migrated via Anthropic-API agents."
          />
          <Shot
            src="/work/scout/chat-welcome.png"
            alt="The HubSpot Customer Agent live on the 90 Seconds website."
            caption="HubSpot Customer Agent, live on 90seconds.com. Configured end to end: tone of voice, scripted answers, guardrails."
          />
          <Shot
            src="/work/web-attribution/hubspot-sync.png"
            alt="HubSpot lifecycle sync from the 90 Seconds web stack."
            caption="Full-funnel attribution. GTM, GA4, PostHog and HubSpot wired together so every visitor is tracked from first touch to CRM."
          />
          <Shot
            src="/work/digital-adelaide/crowd-oval.webp"
            alt="Digital Adelaide attendees at Adelaide Oval."
            caption="Digital Adelaide at Adelaide Oval. The conference I grew from 40 to 270+ delegates as a Director over nine years."
          />
          <Shot
            src="/work/q2-nurture/email-01.png"
            alt="A Q2 nurture email designed for 90 Seconds enterprise marketing buyers."
            caption="Q2 nurture programme for enterprise marketing leaders. Eight fortnightly emails, HubSpot workflows, Tier-0 targeting and suppression."
          />
        </div>
      </section>

      {/* Section 5 — Credentials strip */}
      <section className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5 text-sm text-navy/85">
          <Credential text="15+ years of marketing experience" />
          <Credential text="Certified Practising Marketer, AMI" />
          <Credential text="Three-time HubSpot Impact Award winner (2020, 2020, 2023)" />
          <Credential text="Director, Digital Adelaide (40 to 270+ delegates over 10 years)" />
          <Credential text="B. Media in Marketing, University of Adelaide" />
        </ul>
      </section>

      {/* Section 6 — My full pitch */}
      <section className="bg-navy/[0.04] border-y border-navy/10">
        <div className="mx-auto max-w-3xl px-6 py-20 sm:py-24">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-navy mb-12">
            My full pitch.
          </h2>
          <div className="space-y-6 text-lg leading-relaxed text-navy/85">
            <p>
              I&apos;m a Certified Practising Marketer with 15+ years of
              marketing experience across B2B SaaS, professional services,
              tourism and higher education. Today I&apos;m Head of Marketing at
              90 Seconds, a global B2B video platform. I lead the global
              marketing function from APAC, with two direct reports in the
              region and daily partnership with sales, product and marketing
              counterparts across the US, UK and EMEA. Since June 2024 I have
              generated $5M in opportunities feeding a complex enterprise sales
              motion.
            </p>

            <p>
              Product marketing runs through the work even where the title has
              said something broader. I position technical products for
              demanding buyers, the K-TIG welding platform being the proof
              I&apos;m proudest of, a rebuild that lifted leads 172% and won
              HubSpot&apos;s Platform Excellence award. I build the sales
              enablement myself: 90Labs, a workspace of 29+ assets with a Pitch
              Builder now in beta with the global field team. And I work close
              to product, partnering with our VP of Product on the GTM Playbook
              that maps our market and competitors so positioning starts from
              evidence.
            </p>

            <p>
              LawVu is building LegalOS, an AI-native platform for in-house
              legal teams, and this is where I add something rare. I market
              AI-enabled products today and I build with AI every day. I built
              90Labs in Replit, configured a HubSpot Customer Agent now handling
              live customer queries, and ran a 300+ page website migration with
              a fleet of Anthropic-API agents. That means I can sit with your
              product team to validate the LawVu Engage roadmap, test messaging
              that reflects how the AI actually works, and position LawVu as the
              AI-native choice against legacy legal-tech.
            </p>

            <p>
              Two honest notes. My background is integrated marketing rather
              than a pure product-marketing title, which is exactly the profile
              the role invites. And I haven&apos;t run a formal analyst program
              with Gartner and IDC before. What I have done is manage senior
              stakeholder relationships and represent brands to cautious,
              high-stakes audiences, from enterprise procurement teams to a
              Bruny Island community that started out opposed to us and moved
              from an NPS of -50 to +10. Briefing analysts is a discipline
              I&apos;d learn quickly, on top of relationships I already know how
              to run.
            </p>

            <p>
              On leadership, player-coach is the mode I already work in. I
              managed four specialists at Refuel, each running
              multi-million-dollar client portfolios, and I have two direct
              reports at 90 Seconds today. This is a hands-on role, and
              hands-on is where I&apos;m most useful. I&apos;ll write the talk
              track and coach the person who delivers it.
            </p>

            <p>
              I&apos;m Adelaide-based and I work fully remote. I&apos;m an
              Australian citizen with automatic full working rights in New
              Zealand under the Trans-Tasman arrangement, so there&apos;s
              nothing to sort out on that front. I would welcome the chance to
              talk through what the first 90 days as your Head of Product
              Marketing could look like.
            </p>
          </div>
        </div>
      </section>

      {/* Section 7 — Contact */}
      <section className="mx-auto max-w-3xl px-6 py-20 sm:py-24 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-navy mb-10">
          Let&apos;s talk about LawVu&apos;s category story.
        </h2>
        <ul className="space-y-3 text-lg text-navy/85 mb-12">
          <li>
            <a
              href={`mailto:${EMAIL}`}
              className="hover:text-crimson underline-offset-4 hover:underline"
            >
              {EMAIL}
            </a>
          </li>
          <li>0434 617 672</li>
          <li>
            <a
              href="https://www.linkedin.com/in/rubinacarlson"
              target="_blank"
              rel="noopener"
              className="hover:text-crimson underline-offset-4 hover:underline"
            >
              linkedin.com/in/rubinacarlson
            </a>
          </li>
          <li>
            <a
              href="https://github.com/rubinac-mine"
              target="_blank"
              rel="noopener"
              className="hover:text-crimson underline-offset-4 hover:underline"
            >
              github.com/rubinac-mine
            </a>
          </li>
          <li className="text-navy/60 text-base">
            Adelaide, South Australia. Fully remote, with automatic full New
            Zealand working rights as an Australian citizen.
          </li>
        </ul>
        <a
          href={MAILTO}
          className="inline-block bg-crimson text-cream px-8 py-4 rounded-md font-medium hover:bg-crimson-dark transition"
        >
          Email me about LawVu
        </a>
      </section>

      {/* Footer */}
      <footer className="border-t border-navy/10">
        <div className="mx-auto max-w-5xl px-6 py-10 text-center">
          <p className="font-caveat text-2xl text-navy/70">
            Built in an evening with Claude Code. © Rubina Carlson 2026.
          </p>
        </div>
      </footer>
    </main>
  );
}

function ReceiptCard({
  title,
  tagline,
  body,
}: {
  title: string;
  tagline: string;
  body: string;
}) {
  return (
    <div className="border border-cream/20 bg-navy/40 rounded-lg p-8 hover:border-crimson-light/50 transition">
      <h3 className="text-xl font-semibold mb-2 text-cream">{title}</h3>
      <p className="text-crimson-light italic mb-4">{tagline}</p>
      <p className="text-cream/85 leading-relaxed">{body}</p>
    </div>
  );
}

function DayBlock({
  range,
  heading,
  body,
}: {
  range: string;
  heading: string;
  body: string;
}) {
  return (
    <div>
      <p className="text-crimson font-semibold tracking-wide uppercase text-xs mb-3">
        {range}
      </p>
      <h3 className="text-xl font-semibold mb-4 text-navy">{heading}</h3>
      <p className="text-navy/85 leading-relaxed">{body}</p>
    </div>
  );
}

function Credential({ text }: { text: string }) {
  return (
    <li className="border-l-2 border-crimson pl-4 leading-snug">{text}</li>
  );
}

function Shot({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption: string;
}) {
  return (
    <figure className="border border-navy/10 bg-cream rounded-lg overflow-hidden">
      <div className="relative w-full aspect-[16/10] bg-navy/5">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover object-top"
        />
      </div>
      <figcaption className="px-5 py-4 text-sm text-navy/80 leading-snug">
        {caption}
      </figcaption>
    </figure>
  );
}
