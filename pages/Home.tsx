import React from "react";
import { ArrowRight, Minus, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { DecodeText } from "../components/DecodeText";
import { ScrollRevealText } from "../components/ScrollRevealText";
import { SEO, SITE_URL } from "../components/SEO";
import { ServiceArt, type ServiceArtName } from "../components/ServiceArt";
import { WorkLink } from "../components/works/WorkLink";
import { WorksSection } from "../components/works/WorksSection";
import { bookingLink, SITE_DESCRIPTION } from "../data/site";

const Home: React.FC = () => {
  const marquee = ["PRODUCT STUDIO", "SOFTWARE CONSULTANCY", "BUILT TO SCALE"];

  const services: { number: string; category: string; title: string; description: string; art: ServiceArtName }[] = [
    {
      number: "01",
      category: "PRODUCT & BRAND",
      title: "MVP, Brand Systems & Product Design",
      description:
        "Go from rough concept to market-ready product without overbuilding. We define the core user journey, prototype quickly, and pair intuitive interfaces with a cohesive visual identity, so your product looks credible from day one.",
      art: "product",
    },
    {
      number: "02",
      category: "ENGINEERING",
      title: "Custom Web & Mobile Development",
      description:
        "Full-stack software development built for speed and longevity. We write clean, maintainable code for SaaS platforms, internal tools, and customer-facing web and mobile apps.",
      art: "engineering",
    },
    {
      number: "03",
      category: "CLOUD & SECURITY",
      title: "Cloud Infrastructure & Cybersecurity",
      description:
        "Rock-solid cloud setup and DevOps pipelines with security built in from the start—so your product stays reliable and your customers' data stays protected as traffic grows.",
      art: "cloud",
    },
    {
      number: "04",
      category: "CONSULTANCY",
      title: "Software Consultancy & Technical Strategy",
      description:
        "Unbiased technical advisory for founders and leadership teams. We audit existing codebases, plan scalable architectures, guide build-vs.-buy decisions, and help you hire or unblock your engineering team.",
      art: "consultancy",
    },
  ];

  const founders = [
    {
      name: "Kwesi",
      image: "/images/kwesi.jpeg",
      role: "Engineering & Software Consultancy",
      bio: "With 8+ years in software engineering and 10+ products shipped, Kwesi works directly with founders, CTOs, and business leaders to turn product goals into resilient technical roadmaps and clean production code.",
    },
    {
      name: "Pearl",
      image: "/images/pearl-pic.jpg",
      role: "Creative Direction & Product Design",
      bio: "Pearl leads visual identity and product design at HyperlandHQ. Blending art direction with practical usability, she ensures every product feels human, cohesive, and unmistakable in a crowded market.",
    },
  ];

  const faqs = [
    {
      question: "What services does HyperlandHQ provide?",
      answer:
        "We operate as both a product studio and a software consultancy. You can partner with us for end-to-end product design and custom software development (web, mobile, and SaaS), or engage us for technical consulting—including architecture reviews, product roadmapping, and cloud infrastructure setup.",
    },
    {
      question: "Do you work with early-stage startups or established companies?",
      answer:
        "Both. We help early-stage founders scope and launch lean MVPs quickly, and we advise established teams looking to modernize legacy software, fix performance bottlenecks, or scale new digital products.",
    },
    {
      question: "How does your pricing work?",
      answer:
        "Completely transparently. Depending on your needs, we work on fixed-scope project milestones (ideal for MVPs and redesigns) or monthly retainers for ongoing software consultancy and product engineering—always agreed upon upfront with no hidden fees.",
    },
    {
      question: "What happens after our product launches?",
      answer:
        "We don't disappear at handoff. Every build includes documentation, team onboarding, and post-launch support options—ranging from on-call maintenance and cloud monitoring to ongoing feature development as your user base grows.",
    },
  ];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "HyperlandHQ",
      url: SITE_URL,
      logo: `${SITE_URL}/images/icons/icon-512.png`,
      description: SITE_DESCRIPTION,
      email: "support@hyperlandhq.com",
      sameAs: [
        "https://twitter.com/hyperlandhq",
        "https://github.com/hyperlandhq",
        "https://linkedin.com/company/hyperlandhq",
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "HyperlandHQ",
      url: SITE_URL,
    },
  ];

  return (
    <div className="bg-ground">
      <SEO
        title="HyperlandHQ | Software Product Studio & Technical Consultancy"
        description={SITE_DESCRIPTION}
        path="/"
        jsonLd={jsonLd}
      />
      {/* Hero Section */}
      <section className="bg-ground-warm pt-32 pb-20 md:pt-40 md:pb-28 px-1.5">
        <div className="max-w-165 mx-auto px-5 flex flex-col items-center text-center gap-5 reveal">
          <h1 className="text-[34px] md:text-[52px] font-medium leading-[1.1] tracking-[-0.03em] text-ink text-balance">
            <DecodeText text="We build standout software products—and help you ship yours." />
          </h1>
          <p className="text-[15px] md:text-base leading-[1.7] text-ink-soft max-w-150">
            HyperlandHQ is a product-focused studio and software consultancy. From launching our own tools in legal
            tech, commerce, and productivity to advising and engineering custom software for growing teams, we turn
            complex ideas into fast, reliable products people actually use.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-3 mt-2">
            <WorkLink
              link={bookingLink}
              className="inline-flex items-center justify-center bg-inverse text-on-inverse px-5 py-2.5 rounded-lg font-medium hover:bg-inverse-hover transition-colors text-[13px] whitespace-nowrap"
            >
              Book a Consultancy Call
            </WorkLink>
            <Link
              to="/works"
              className="group inline-flex items-center justify-center gap-2 text-ink px-5 py-2.5 rounded-lg font-medium hover:bg-surface transition-colors text-[13px] whitespace-nowrap"
            >
              Explore Our Products
              <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

          <p className="text-[13px] leading-6.5 text-ink-soft mt-2 text-balance">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary align-middle mr-2" />
            Trusted by 20+ teams across legal tech, commerce, health tech, and productivity.
          </p>
        </div>
      </section>

      {/* Marquee Section */}
      <section className="py-20 border-y border-line overflow-hidden bg-ground-cool">
        {/* Two identical halves, each wider than the screen, so the loop has no seam. */}
        <div className="flex w-max whitespace-nowrap animate-marquee [animation-duration:90s]! motion-reduce:animate-none!">
          {[...Array(4)].map((_, copy) => (
            <div key={copy} className="flex shrink-0" aria-hidden={copy > 0}>
              {marquee.map((phrase) => (
                <span
                  key={phrase}
                  className="text-6xl md:text-8xl font-black text-line-strong dark:text-ink-faint after:content-['•'] after:mx-6 md:after:mx-10"
                >
                  {phrase}
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* Statement Section */}
      <section className="bg-ground-warm px-6 pt-28 pb-28 md:pt-40 md:pb-40 border-b border-line-strong dark:border-line">
        <ScrollRevealText
          className="max-w-145 mx-auto text-center"
          blocks={[
            {
              as: "h2",
              className: "mb-8 text-balance text-2xl md:text-[32px] font-medium leading-tight tracking-[-0.02em]",
              text: "Great ideas stall when the software can't keep up.",
            },
            {
              className: "mb-5 text-[15px] md:text-base leading-[1.7]",
              color: "--color-ink-body",
              text: "Too many teams get stuck between agencies that only care about mockups and developers who ship brittle code. The result? Slow releases, costly rebuilds, and frustrated users who quietly churn.",
            },
            {
              className: "text-[15px] md:text-base leading-[1.7]",
              color: "--color-ink-body",
              text: "We've been there ourselves. We build and run our own software products, so our advice comes from what we've shipped, broken, fixed, and kept alive. Whether you need a hands-on engineering partner to build your MVP or senior software consultancy to untangle your architecture, we bring real-world product judgment to every decision.",
            },
          ]}
        />
      </section>

      <WorksSection />

      {/* Services Grid Section */}
      <section className="py-32 px-6 bg-ground-cool border-t border-line-strong dark:border-line" id="services">
        <div className="max-w-7xl mx-auto">
          <div className="mb-24 reveal">
            <span className="text-[10px] font-bold text-primary dark:text-green-500 uppercase tracking-[0.3em] mb-4 block">
              SERVICES &amp; CAPABILITIES
            </span>
            <h2 className="text-5xl md:text-6xl font-bold text-ink tracking-tight max-w-4xl">
              Product execution and software consultancy, under one roof.
            </h2>
            <p className="mt-6 text-base leading-[1.7] text-ink-soft max-w-xl">
              Hire us to build your product end-to-end, or bring us in as your technical advisors to guide your team.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {services.map((service, i) => (
              <div
                key={service.number}
                className={`group bg-surface flex flex-col rounded-lg overflow-hidden reveal stagger-${(i % 4) + 1}`}
              >
                <ServiceArt name={service.art} />
                <div className="flex-1 flex flex-col p-8">
                  <h3 className="text-xl font-bold text-ink leading-snug mb-4">{service.title}</h3>
                  <p className="text-ink-soft text-sm leading-relaxed mb-10">{service.description}</p>
                  <span className="mt-auto text-[10px] font-bold text-ink-muted uppercase tracking-[0.2em]">
                    {service.number} / {service.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who We Are Section */}
      <section className="py-32 px-6 border-t border-line bg-ground-cool">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20">
            <span className="text-[10px] font-bold text-ink-soft uppercase tracking-[0.3em] mb-4 block">WHO WE ARE</span>
            <h2 className="text-4xl md:text-5xl font-bold text-ink tracking-tight max-w-2xl text-balance">
              Builders first. Advisors because we've done the work.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start border-t border-line pt-10 mb-24">
            <h3 className="lg:col-span-4 text-2xl font-bold text-ink leading-snug">Why teams work with us</h3>
            <p className="lg:col-span-8 text-xl text-ink-body leading-relaxed">
              Most consultancies have never had to keep a product alive after launch. At HyperlandHQ, we live with the
              software we build. Every architectural choice, interface detail, and roadmap trade-off is measured against
              two things:{" "}
              <strong className="font-medium text-ink">
                does it help the user, and will it hold up as the business grows?
              </strong>
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {founders.map((founder) => (
              <React.Fragment key={founder.name}>
                <div className="relative aspect-4/5 rounded-xl overflow-hidden reveal">
                  <img
                    loading="lazy"
                    src={founder.image}
                    alt={`${founder.name}, HyperlandHQ co-founder`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-10 left-10 text-black text-shadow-md text-shadow-gray-400">
                    <h3 className="text-2xl font-bold mb-1 tracking-tight">{founder.name}</h3>
                    <p className="text-black/80 font-light">Co-Founder</p>
                  </div>
                </div>
                <div className="bg-surface p-8 xl:p-10 rounded-xl reveal stagger-1">
                  <p className="text-[15px] font-medium text-ink leading-snug mb-4">{founder.role}</p>
                  <p className="text-sm text-ink-soft leading-relaxed">{founder.bio}</p>
                </div>
              </React.Fragment>
            ))}
          </div>

          <div className="mt-10 flex md:justify-end">
            <Link
              to="/about"
              className="group inline-flex items-center gap-2 py-2 text-[15px] font-medium text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink transition-colors"
            >
              See more about us
              <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-32 px-6 bg-ground-cool">
        <div className="max-w-3xl mx-auto text-center mb-20">
          <h2 className="text-xl font-bold text-ink mb-4">
            Common questions before we work together
          </h2>
        </div>
        <div className="max-w-3xl mx-auto space-y-4">
          {/* Native <details>: answers stay in the HTML for search engines. `name` keeps one open at a time. */}
          {faqs.map((faq, i) => (
            <details
              key={faq.question}
              name="faq"
              className={`group bg-surface rounded-xl border border-line overflow-hidden reveal stagger-${(i % 4) + 1}`}
            >
              <summary className="px-8 py-6 flex justify-between items-center gap-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                <h3 className="text-sm font-bold text-ink">{faq.question}</h3>
                <Plus size={16} className="shrink-0 text-ink group-open:hidden" aria-hidden="true" />
                <Minus size={16} className="shrink-0 text-ink hidden group-open:block" aria-hidden="true" />
              </summary>
              <p className="px-8 py-6 text-sm text-ink-soft leading-relaxed border-t border-line-faint">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="px-6 py-20 pb-40">
        <div className="max-w-7xl mx-auto">
          <div className="relative rounded-lg overflow-hidden bg-black text-white p-12 md:p-24 min-h-[500px] flex flex-col justify-center reveal">
            {/* Background Image / Overlay */}
            <div className="absolute inset-0 opacity-40">
              <img
                loading="lazy"
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=2070"
                alt="Team collaborating at HyperlandHQ"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent"></div>

            <div className="relative z-10 max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight text-balance">
                Ready to build software that actually holds up?
              </h2>
              <p className="text-neutral-300 text-lg mb-12 border-l-2 border-primary pl-6 py-2">
                Whether you're launching a new product from scratch or need an experienced software consultancy in your
                corner, let's talk through what you're building.
              </p>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <WorkLink
                  link={bookingLink}
                  className="inline-flex items-center justify-center bg-primary text-white px-7 py-3.5 rounded-lg text-sm font-medium hover:bg-primary-hover transition-colors whitespace-nowrap"
                >
                  Book a Discovery Call
                </WorkLink>
                <Link
                  to="/works"
                  className="group inline-flex items-center justify-center gap-2 text-white px-7 py-3.5 rounded-lg text-sm font-medium hover:bg-white/10 transition-colors whitespace-nowrap"
                >
                  See Our Work
                  <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
