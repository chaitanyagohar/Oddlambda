import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { SERVICE_PAGES } from "../../seo/servicePages";
import { SERVICE_CONTENT } from "./serviceContent";

const ease = [0.16, 1, 0.3, 1];
const h2 = "m-0 font-corp text-[38px] md:text-[60px] font-bold uppercase tracking-[-0.03em] leading-[0.95]";
const label = "font-mono text-[12px] uppercase tracking-widest";

export default function ServiceDetailPage({ slug }) {
  const page = SERVICE_PAGES.find((p) => p.slug === slug);
  const c = SERVICE_CONTENT[slug];

  return (
    <main className="w-full bg-[#EAE6CD] text-[#0a0a0a]">
      <section className="px-4 md:px-8 lg:px-12 pt-28 md:pt-36 pb-16 md:pb-24">
        <nav aria-label="Breadcrumb" className={`border-t border-[#0a0a0a]/20 pt-4 mb-12 md:mb-16 flex flex-wrap gap-x-3 gap-y-1 text-[#0a0a0a]/65 ${label}`}>
          <Link to="/" className="hover:text-[#0a0a0a]">Home</Link>
          <span aria-hidden="true">/</span>
          <Link to="/services" className="hover:text-[#0a0a0a]">Services</Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#0a0a0a]">{page.name}</span>
        </nav>

        <h1 className="m-0">
          <span className="block text-[18px] md:text-[22px] font-bold mb-5">{page.name}</span>
          <motion.span
            initial={{ y: 30 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.7, ease }}
            className="block max-w-[1200px] font-corp text-[13vw] md:text-[8.5vw] lg:text-[7.2vw] font-bold uppercase tracking-[-0.04em] leading-[0.88] [text-wrap:balance]"
          >
            {c.headline}
          </motion.span>
        </h1>

        <div className="mt-10 md:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <p className="lg:col-span-7 m-0 text-[18px] md:text-[22px] leading-[1.5] font-medium">{c.summary}</p>
          <div className="lg:col-span-5 flex flex-wrap lg:justify-end items-start gap-3">
            <Link to="/contact" className={`inline-flex items-center gap-3 bg-[#0a0a0a] text-[#EAE6CD] px-6 py-4 hover:bg-[#2a2a2a] transition-colors ${label}`}>
              Get a quote <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <Link to="/projects" className={`inline-flex items-center border border-[#0a0a0a]/40 px-6 py-4 hover:bg-[#0a0a0a]/5 transition-colors ${label}`}>
              See projects
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#0a0a0a] text-[#EAE6CD] px-4 md:px-8 lg:px-12 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <h2 className={`lg:col-span-5 ${h2}`}>What's included</h2>
          <p className="lg:col-span-7 m-0 text-[17px] md:text-[19px] leading-[1.6] text-[#EAE6CD]/80">{c.problem}</p>
        </div>
        <dl className="mt-12 md:mt-16 mb-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10">
          {c.includes.map(([title, text]) => (
            <div key={title} className="border-t border-[#EAE6CD]/20 pt-5 pb-9">
              <dt className="font-corp text-[24px] font-bold uppercase tracking-[-0.01em] leading-[1.1]">{title}</dt>
              <dd className="m-0 mt-3 text-[16px] leading-[1.6] text-[#EAE6CD]/75">{text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="px-4 md:px-8 lg:px-12 py-16 md:py-24">
        <h2 className={h2}>How it works</h2>
        <ol className="list-none m-0 p-0 mt-10 md:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8">
          {c.steps.map(([title, text], i) => (
            <li key={title} className="border-t border-[#0a0a0a] pt-4 pb-9">
              <span className="font-mono text-[13px] text-[#0a0a0a]/65">{i + 1}</span>
              <h3 className="m-0 mt-5 font-corp text-[26px] font-bold uppercase tracking-[-0.01em] leading-[1.05]">{title}</h3>
              <p className="m-0 mt-3 text-[16px] leading-[1.6] text-[#0a0a0a]/75">{text}</p>
            </li>
          ))}
        </ol>

        <div className="mt-10 md:mt-16 border-t border-[#0a0a0a]/20 pt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12">
          <h2 className={`lg:col-span-5 ${h2}`}>Pricing</h2>
          <div className="lg:col-span-7">
            <p className="m-0 text-[17px] md:text-[19px] leading-[1.6]">{c.pricing}</p>
            <Link to="/services" className="inline-block mt-5 font-bold underline underline-offset-4">Compare website packages</Link>
          </div>
        </div>

        {c.work && (
          <div className="mt-12 md:mt-16 border-t border-[#0a0a0a]/20 pt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12">
            <h2 className={`lg:col-span-5 ${h2}`}>Live work</h2>
            <ul className="lg:col-span-7 list-none m-0 p-0">
              {c.work.map(([name, url]) => (
                <li key={url} className="border-b border-[#0a0a0a]/20">
                  <a href={url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between py-4 font-corp text-[26px] font-bold uppercase hover:pl-2 transition-all">
                    {name} <ArrowUpRight size={20} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      <section className="px-4 md:px-8 lg:px-12 pb-16 md:pb-24">
        <div className="border-t border-[#0a0a0a]/20 pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <h2 className={`lg:col-span-5 ${h2}`}>Common questions</h2>
          <div className="lg:col-span-7">
            {c.faqs.map(([q, a]) => (
              <div key={q} className="border-b border-[#0a0a0a]/20 pb-7 mb-7 last:border-b-0 last:mb-0">
                <h3 className="m-0 text-[19px] md:text-[21px] font-bold leading-[1.35]">{q}</h3>
                <p className="m-0 mt-3 text-[16px] md:text-[17px] leading-[1.65] text-[#0a0a0a]/80">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0a0a0a] text-[#EAE6CD] px-4 md:px-8 lg:px-12 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-7">
          <h2 className={h2}>Tell us what you need</h2>
          <p className="mt-5 mb-8 max-w-xl text-[17px] leading-[1.6] text-[#EAE6CD]/80">
            Send a few lines about your business and goal. We'll reply with questions, a clear scope and a price.
          </p>
          <Link to="/contact" className={`inline-flex items-center gap-3 bg-[#EAE6CD] text-[#0a0a0a] px-6 py-4 hover:bg-white transition-colors ${label}`}>
            Start a project <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <nav aria-label="Related services" className="lg:col-span-5">
          <h2 className="m-0 mb-3 text-[16px] font-bold">Related services</h2>
          {c.related.map((r) => (
            <Link key={r} to={`/services/${r}`} className="flex items-center justify-between gap-4 border-t border-[#EAE6CD]/20 py-4 font-corp text-[22px] font-bold uppercase hover:pl-2 transition-all">
              {SERVICE_PAGES.find((p) => p.slug === r).name} <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          ))}
        </nav>
      </section>
    </main>
  );
}
