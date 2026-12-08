import Image from "next/image";
import Link from "next/link";
import styles from "./horizontal-feature-reveal.module.css";

const services = [
  { title: "Website Development", text: "I build responsive websites and full-stack web apps with React and Next.js, with Node.js APIs where the project needs them.", image: "website-development", alt: "Illustration of a website development workspace" },
  { title: "UI/UX Design", text: "I turn requirements into page layouts and reusable components, with clear navigation and forms that work on mobile.", image: "interface-design", alt: "Illustration of website interface design" },
  { title: "Technical SEO", text: "I set up page titles, canonical URLs, sitemaps, and crawlable content, then check how search engines can access the site.", image: "technical-seo", alt: "Illustration of website architecture" },
  { title: "Digital Marketing", text: "I build landing pages around a clear offer and next step, with room for analytics and future improvements.", image: "digital-marketing", alt: "Illustration of a digital marketing workspace" },
  { title: "Deployment", text: "I set up hosting, preview deployments, and production handoff so a site is straightforward to release and maintain.", image: "deployment", alt: "Illustration of deployment infrastructure" },
];

export function HorizontalFeatureReveal() {
  return (
    <section className={styles.section} id="services" aria-labelledby="services-title">
      <div className={styles.viewport}>
        <header className={styles.header}>
          <h2 id="services-title" className="text-2xl font-bold uppercase tracking-tight md:text-4xl">Our Services</h2>
          <div className="mt-3 h-1 w-16 bg-[#ff5800]" />
          <p className={styles.hint}>Swipe to explore services →</p>
        </header>
        <ul className={styles.track} tabIndex={0} aria-label="Website development services" data-lenis-prevent-horizontal>
          {services.map((service, index) => (
            <li key={service.image} className={styles.slide}>
              <div className={styles.content}>
                <div>
                  <span className="text-xl font-extrabold tracking-widest text-[#ff5800] lg:text-4xl" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  <h3 className="my-3 text-3xl font-extrabold uppercase leading-none tracking-tight lg:text-[clamp(2.75rem,6vw,5.5rem)]">{service.title}</h3>
                  <p className="max-w-xl text-base leading-relaxed text-zinc-300 lg:text-xl">{service.text}</p>
                </div>
                <div className={styles.image}>
                  <Image src={`/services/${service.image}.webp`} alt={service.alt} fill sizes="(min-width: 1024px) 400px, (min-width: 768px) 400px, 88vw" className="object-cover" />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div className="mx-auto flex max-w-7xl flex-wrap gap-x-6 gap-y-3 px-6 py-6 text-sm text-orange-300 lg:px-16">
        <Link className="underline underline-offset-4" href="/projects">See website projects</Link>
        <Link className="underline underline-offset-4" href="/faqs#website-development">Website development FAQs</Link>
      </div>
    </section>
  );
}
