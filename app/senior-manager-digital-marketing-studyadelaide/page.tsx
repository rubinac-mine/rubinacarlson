import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title:
    "Rubina Carlson — your next Senior Manager, Digital Marketing at StudyAdelaide.",
  description:
    "Rubina Carlson, your next Senior Manager, Digital Marketing at StudyAdelaide. A two-time HubSpot Impact Award winner who markets a global video platform for a living and has spent a decade building Adelaide's biggest marketing community.",
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
};

const EMAIL = "rubina.carlson@gmail.com";
const EMAIL_SUBJECT = "Senior Manager, Digital Marketing - StudyAdelaide";
const MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent(EMAIL_SUBJECT)}`;
const CV_PATH =
  "/senior-manager-digital-marketing-studyadelaide/Rubina-Carlson-CV.pdf";

export default function StudyAdelaidePage() {
  return (
    <main className="flex-1">
      {/* Header */}
      <header className="border-b border-navy/10 bg-cream/90 backdrop-blur sticky top-0 z-10">
        <div className="mx-auto max-w-5xl px-6 py-4 flex items-center justify-between gap-4">
          <span className="font-semibold tracking-tight text-navy">
            Rubina Carlson
          </span>
          <span className="hidden sm:inline text-sm text-navy/60">
            For StudyAdelaide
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
              Your next Senior Manager, Digital Marketing at StudyAdelaide.
              <br />
              <span className="text-navy/70">
                A two-time HubSpot Impact Award winner who markets a global
                video platform for a living and has spent a decade selling
                Adelaide as its biggest marketing community builder.
              </span>
            </p>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-navy/80">
              Since joining 90 Seconds I have generated $5M in opportunities
              across inbound, paid, content, ABM and lifecycle, running the
              demand engine on HubSpot with full-funnel attribution. Before
              that I led a four-person team at Refuel Creative to a HubSpot
              Impact Award for Platform Excellence (172% lead lift) and an 82x
              ROAS Google Search campaign. For the past ten years I have also
              served as a Director of Digital Adelaide, growing it from a
              40-person meetup into South Australia&apos;s largest marketing
              conference with over 270 delegates. Selling Adelaide is not a
              pitch for me. It is what I already do.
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

      {/* Section 2 — Why StudyAdelaide, why now */}
      <section className="bg-cream-light border-y border-navy/10">
        <div className="mx-auto max-w-3xl px-6 py-20 sm:py-24">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-navy mb-8">
            Why StudyAdelaide, why now.
          </h2>
          <div className="space-y-6 text-lg leading-relaxed text-navy/85">
            <p>
              The Senior Manager, Digital Marketing role appeals to me because
              it would let me own the digital strategy across website, CRM,
              social, paid and video storytelling, optimise every channel
              against a clear return-on-investment frame, and lead and coach a
              digital team. That is the exact shape of the work I do best.
            </p>
            <p>
              Adelaide is my home and my community. For ten years I have run
              Digital Adelaide, growing it from a 40-person meetup into the
              state&apos;s largest marketing conference, and I sit inside the
              startup ecosystem at Stone and Chalk every month. StudyAdelaide&apos;s
              whole job is to make the case for this city to the world. Making
              that case, to a global audience, is something I already do every
              week for a living.
            </p>
            <p>
              The higher-education buyer is familiar territory too. At Refuel
              Creative I ran digital work for university and higher-education
              clients, and for an executive growth programme at the University
              of South Australia I exceeded the MQL target by 3.8x. I understand
              how education providers think about enrolment, brand and pipeline,
              which is the ecosystem StudyAdelaide serves.
            </p>
            <p>
              I am looking for a senior digital role in Adelaide with a mission
              I believe in, dedicated budgets, and the appetite to keep pace
              with the tools the audience is actually using. This one is all
              three.
            </p>
          </div>
        </div>
      </section>

      {/* Section 3 — Three pillars */}
      <section className="mx-auto max-w-5xl px-6 py-20 sm:py-24">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-navy mb-14 max-w-2xl">
          What I would bring to the StudyAdelaide digital function.
        </h2>
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <h3 className="text-xl font-semibold mb-3 text-navy">
              Every channel you named, run end to end.
            </h3>
            <p className="text-navy/80 leading-relaxed">
              Website, CRM, social, SEO, analytics and paid media are the spine
              of how I run a digital function, and I run them together, not in
              silos. I have won two HubSpot Impact Awards: Platform Excellence
              in 2023 for the K-TIG rebuild that lifted leads 172% in three
              months, and Grow Better Sales in 2020 for a nurture programme that
              drove a 445% subscription increase. At 90 Seconds the same muscle
              sits behind $5M in pipeline, with GTM, GA4, PostHog and HubSpot
              wired together so every visitor is tracked from first touch to
              CRM and every dollar of spend is measured against return.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-3 text-navy">
              Storytelling built for video.
            </h3>
            <p className="text-navy/80 leading-relaxed">
              StudyAdelaide&apos;s brief calls for storytelling across video,
              social and campaigns. I market a global B2B video creation
              platform for a living, so video-led storytelling is not a stretch
              goal for me, it is the daily craft. I know how to turn a place
              and its people into content that travels across channels, and I
              have proven it at destination scale, taking SeaLink&apos;s Bruny
              Island launch from an NPS of -50 to +10 in six months by standing
              up the website, email and social presence and becoming the trusted
              voice in the community.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-3 text-navy">
              An AI and AEO builder, not just a user.
            </h3>
            <p className="text-navy/80 leading-relaxed">
              Your selection criteria name AEO and AI-driven solutions
              explicitly. For the past two years I have built practical AI
              tooling with Replit, Claude Code and the Anthropic API. I led a
              300+ page website migration using Anthropic-API agents, configured
              the HubSpot Customer Agent to handle inbound as a first touch, and
              I work on making content discoverable in answer engines, not just
              search. I market AI-enabled products today and I build with AI
              every day. That double fluency means I can bring the team along
              rather than outsource the thinking.
            </p>
          </div>
        </div>
      </section>

      {/* Section 3.5 — 90-day plan */}
      <section className="bg-cream-light border-y border-navy/10">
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
              body="Spend the first month with the digital team, the marketing leadership, and the education-provider and government stakeholders StudyAdelaide works alongside. Audit the current website, CRM and social setup, the live paid campaigns, the analytics and the reporting cadence. Understand the international-student journey as StudyAdelaide already maps it, and where prospective students actually make decisions. Earn context before changing anything."
            />
            <DayBlock
              range="Days 31 to 60"
              heading="Shape three plays."
              body="Pick three digital plays that compound. My first guesses, subject to what the audit reveals: a paid and organic performance reset across the highest-intent markets with a clean ROI frame, a video-led storytelling series that makes the Adelaide case in the channels students use, and an AEO and CRM lifecycle build so enquiries are captured, nurtured and measured end to end. Each play stands up with a defined measurement frame."
            />
            <DayBlock
              range="Days 61 to 90"
              heading="Ship and report."
              body="First paid optimisation cycle reported with before-and-after metrics. First storytelling series live across social and video. First AEO and lifecycle improvements shipped and measured. First clean performance read into leadership, with cost-per-outcome and return broken out by market and channel. Lessons documented for the next quarter, and the team clear on what we are testing next."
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
            I&apos;m proud of these achievements. Results that genuinely moved
            the needle.
          </p>
          <div className="grid gap-6 md:grid-cols-2">
            <ReceiptCard
              title="Digital Adelaide, 40 to 270+ delegates"
              tagline="Ten years selling Adelaide to marketers."
              body="I took on Digital Adelaide (then Social Media Day Adelaide) as a small community event for 40 marketers. A decade later it is South Australia's largest marketing conference, with over 270 delegates and a national speaker roster, run by three directors on top of their day jobs. Making the case for Adelaide, and building an audience around it, is the muscle StudyAdelaide runs on."
            />
            <ReceiptCard
              title="From zero to $5M in pipeline at 90 Seconds"
              tagline="A global demand engine built in eighteen months."
              body="When I joined 90 Seconds, the demand engine had to be rebuilt from scratch. Eighteen months later, $5M in opportunities sourced and influenced across inbound, paid, content, ABM and lifecycle, feeding a complex global sales motion. The number is reported into leadership every cycle. Credit belongs to a small team punching above its weight."
            />
            <ReceiptCard
              title="3.8x over MQL target for UniSA"
              tagline="Higher-education marketing, proven."
              body="For an executive growth programme at the University of South Australia I ran the digital acquisition and beat the marketing-qualified-lead target by 3.8x. Higher education is the ecosystem StudyAdelaide serves, and I understand how providers think about enrolment, brand and pipeline because I have marketed for them."
            />
            <ReceiptCard
              title="172% lead lift for K-TIG"
              tagline="HubSpot Impact Award, Platform Excellence, 2023."
              body="The HubSpot rebuild had to handle Marketing, Sales, Service and CMS in one connected system, with 307 custom reports across 17 dashboards. Three months after launch, leads were up 172%. HubSpot named it Platform Excellence at the 2023 Impact Awards. Proof I can make a CRM the measurable spine of a digital function."
            />
            <ReceiptCard
              title="82x ROAS for a national hostel chain"
              tagline="Paid performance treated as a craft."
              body="Tight audience work, ruthless keyword pruning and weekly creative iteration delivered an 82x return on ad spend on Google Search, roughly $410,000 in attributable revenue from a single campaign for a travel-accommodation brand serving a young, mobile, international audience. Built and tuned by the team I led at Refuel with clean reporting into a weekly review."
            />
            <ReceiptCard
              title="300+ page website migration in weeks"
              tagline="AI-scored inventory and Anthropic-API agents."
              body="The 2026 90 Seconds website rebuild had 300+ legacy pages to migrate. The conventional path would have taken months. I built a fleet of Anthropic-API agents to crawl, classify, score and migrate the content, with an AI-scored inventory guiding what stayed, merged and dropped. A multi-month migration compressed into a few weeks. This is what AI-driven and AEO thinking looks like in practice."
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
          year, plus the Adelaide marketing community I have built over a
          decade.
        </p>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <Shot
            src="/work/digital-adelaide/crowd-oval.webp"
            alt="Digital Adelaide attendees at Adelaide Oval."
            caption="Digital Adelaide at Adelaide Oval. The marketing conference I have grown from 40 to 270+ delegates as a Director over ten years. Selling Adelaide, in practice."
          />
          <Shot
            src="/work/90-seconds/website-new.png"
            alt="The new 90 Seconds website, rebuilt in 2026."
            caption="The new 90 Seconds website. Rebuilt with Claude Code and Replit, with 300+ legacy pages migrated via Anthropic-API agents."
          />
          <Shot
            src="/work/scout/chat-welcome.png"
            alt="The HubSpot Customer Agent live on the 90 Seconds website."
            caption="HubSpot Customer Agent, live on 90seconds.com. Configured end to end: tone of voice, scripted answers, guardrails. AI as the first touch on inbound."
          />
          <Shot
            src="/work/web-attribution/hubspot-sync.png"
            alt="HubSpot lifecycle sync from the 90 Seconds web stack."
            caption="Full-funnel web attribution. GTM, GA4, PostHog and HubSpot wired together so every visitor is tracked from first touch to CRM and every campaign is measured on return."
          />
          <Shot
            src="/work/q2-nurture/email-01.png"
            alt="A Q2 nurture email designed for 90 Seconds enterprise buyers."
            caption="Q2 nurture programme. Eight fortnightly emails, HubSpot workflows, audience targeting and suppression. Lifecycle marketing that captures and converts enquiry."
          />
          <Shot
            src="/work/90-seconds/90labs-pitch-builder-home.png"
            alt="The 90Labs Pitch Builder homepage."
            caption="90Labs Pitch Builder. A sales-enablement tool I built in Replit, now in beta with the global sales team. Building with AI, not just talking about it."
          />
        </div>
      </section>

      {/* Section 5 — Credentials strip */}
      <section className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 text-sm text-navy/85">
          <Credential text="15+ years of marketing experience" />
          <Credential text="Certified Practising Marketer, AMI" />
          <Credential text="Two-time HubSpot Impact Award winner (2020, 2023)" />
          <Credential text="Director, Digital Adelaide (40 to 270+ delegates over 10 years)" />
          <Credential text="B. Media in Marketing, University of Adelaide" />
          <Credential text="Working with Children Check and National Police Check current" />
        </ul>
      </section>

      {/* Section 6 — My full pitch */}
      <section className="bg-cream-light border-y border-navy/10">
        <div className="mx-auto max-w-3xl px-6 py-20 sm:py-24">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-navy mb-12">
            My full pitch.
          </h2>
          <div className="space-y-6 text-lg leading-relaxed text-navy/85">
            <p>
              I&apos;m a Certified Practising Marketer with 15+ years of
              marketing experience across B2B SaaS, professional services,
              tourism and higher education. Today I&apos;m Head of Marketing at
              90 Seconds, a global B2B video creation platform. I lead the
              global marketing function from APAC, with two direct reports in
              the region and daily partnership with sales and marketing
              counterparts across the US, UK and EMEA. Since June 2024 I have
              generated $5M in opportunities through inbound, paid, content,
              ABM and lifecycle programmes, all measured against return.
            </p>

            <p>
              The channels StudyAdelaide names in the brief are the channels I
              run every day. Website, CRM, social, SEO, analytics and paid
              media, wired together so nothing is measured in isolation. At 90
              Seconds I have GTM, GA4, PostHog and HubSpot connected end to
              end, so every visitor is tracked from first touch to CRM and
              every dollar of spend is judged on outcome. That is the muscle
              behind the $5M number, and it is the muscle StudyAdelaide is
              asking for.
            </p>

            <p>
              Storytelling across video sits at the centre of the role, and it
              is the centre of my day job. I market a video platform for a
              living. Before 90 Seconds I led a four-person team at Refuel
              Creative across government, defence, aged care, disability, higher
              education and SaaS clients. That period delivered two HubSpot
              Impact Awards, an 82x ROAS Google Search campaign worth roughly
              $410,000 in revenue, and 3.8x over the MQL target on an
              executive-audience programme at the University of South
              Australia. I have taken a destination brand from an NPS of -50 to
              +10 by earning a community&apos;s trust, which is close to the
              work of making the case for a city.
            </p>

            <p>
              Adelaide is not a line on my CV, it is where I have built a
              marketing community for a decade. Ten years running Digital
              Adelaide, from 40 people to 270-plus, and monthly immersion in
              the startup ecosystem at Stone and Chalk. StudyAdelaide&apos;s
              mission, selling this city to the world, is something I already
              do and genuinely believe in.
            </p>

            <p>
              Your criteria call out AEO and AI-driven solutions, and that is
              my edge. For the past two years I have built practical AI tooling
              with Replit, Claude Code and the Anthropic API: a 300+ page
              website migration run by Anthropic-API agents, a HubSpot Customer
              Agent handling inbound as a first touch, and content built to be
              found in answer engines, not just search. I'm strongest at problem
              framing and rapid prototyping with AI, not deep engineering, and
              that means I can bring a team along rather than outsource the
              thinking.
            </p>

            <p>
              On the practicals: I&apos;m Adelaide-based and an Australian
              citizen, I hold a current Working with Children Check and
              National Police Check, and I&apos;m glad the role is a three-year
              term. I would welcome the chance to talk through what the first
              90 days of the StudyAdelaide digital plan could look like in
              practice.
            </p>
          </div>
        </div>
      </section>

      {/* Section 7 — Contact */}
      <section className="mx-auto max-w-3xl px-6 py-20 sm:py-24 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-navy mb-10">
          Let&apos;s talk about the first 90 days.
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
          <li className="text-navy/60 text-base">
            Adelaide, South Australia. Australian citizen.
          </li>
        </ul>
        <a
          href={MAILTO}
          className="inline-block bg-crimson text-cream px-8 py-4 rounded-md font-medium hover:bg-crimson-dark transition"
        >
          Email me about StudyAdelaide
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
