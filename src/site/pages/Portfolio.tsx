import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import SplitReveal from '../components/craft/SplitReveal';
import WalkthroughVideo from '../components/craft/WalkthroughVideo';
import WorkCard from '../components/craft/WorkCard';
import PreFooterCTA from '../components/craft/PreFooterCTA';
import Panel from '../components/craft/Panel';
import Tag from '../components/craft/Tag';
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion';
import { EASE_ARR, fadeUp, stagger, viewport } from '../lib/motion';

// Real, local, optimised client tiles.
const TILE = (c: string) => `/assets/clients/${c}/tile.webp`;

/** Smaller jobs — plain cards, or a linked video card when a case page exists. */
interface MoreItem {
  type: string;
  name: string;
  blurb: string;
  /** Optional real local thumbnail; text-only card when absent. */
  image?: string;
  /** Optional muted walkthrough loop shown in place of the thumbnail. */
  video?: string;
  /** Case-study route — the whole card becomes a link when present. */
  href?: string;
}

const MORE: MoreItem[] = [
  {
    type: 'Service site + Automation',
    name: 'JJ Glassworks',
    blurb: 'Service site, quote requests, automated email lead notifications. The walkthrough shows the site as I originally built it.',
    image: '/assets/videos/work/jj-glass-walkthrough-poster.webp',
    video: '/assets/videos/work/jj-glass-walkthrough.mp4',
    href: '/work/jj-glass',
  },
  {
    type: 'Internal tool · In development',
    name: 'Gift issuing system',
    blurb: 'Built for NSA Mining through African Nomad: eligibility lookup, slip printing, reporting.',
  },
  {
    type: 'Hosting + Brand',
    name: 'Tuscany SA',
    blurb: 'Email hosting, domain management, IT support, logo + email banner.',
  },
];

/**
 * Portfolio — all client work, alternating stacked panels (Cuberto card-slide).
 * Hero (white) → featured case studies as a staggered WorkCard reel (white) →
 * the smaller jobs as plain border cards (offwhite) → end CTA. No pricing.
 */
export default function Portfolio() {
  const reduced = usePrefersReducedMotion();
  return (
    <>
      <Panel bg="white" first className="px-6 pb-28 pt-28 md:px-10 md:pb-40 md:pt-40">
        <div className="mx-auto grid w-full max-w-6xl items-start gap-9 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:pt-10">
            <SplitReveal
              as="h1"
              trigger="mount"
              segments={[{ text: 'Selected' }, { text: 'work.', serif: true }]}
              className="text-[clamp(52px,7.5vw,108px)] font-semibold leading-[0.98] tracking-[-0.04em] text-site-ink"
            />
            <p className="mt-4 max-w-sm text-[17px] leading-[1.6] text-site-text-body md:mt-6">
              Websites and systems I’ve built for South African businesses, from a buyer’s first quote to the team handling the order.
            </p>
          </div>
          <div>
            <h2 className="sr-only">Featured case study</h2>
            <WorkCard
              to="/work/african-nomad-catalogue"
              label="Catalogue + Branding Studio"
              title="African Nomad"
              blurb="A buyer can choose a product, place their logo and carry the artwork into a bulk quote. I’m also involved in this business."
              media={{
                type: 'image',
                src: '/assets/clients/african-nomad/branding-studio.webp',
                mobileFallback: '/assets/clients/african-nomad/portfolio-mobile.webp',
                alt: 'The African Nomad emblem placed on a cotton tote in Branding Studio.',
              }}
              ratio="4/3"
              priority
            />
          </div>
        </div>
      </Panel>

      <Panel bg="offwhite" className="px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto w-full max-w-6xl">
          <SplitReveal
            as="h2"
            segments={[{ text: 'More case' }, { text: 'studies.', serif: true }]}
            className="mb-12 text-[clamp(34px,5vw,64px)] font-semibold leading-[1.02] tracking-[-0.03em] text-site-ink md:mb-16"
          />

          <div className="grid grid-cols-1 gap-x-12 gap-y-16 md:grid-cols-2">
            <div className="flex flex-col gap-16 md:gap-24">
              <WorkCard
                to="/work/blom"
                label="E-commerce + Automation"
                title="BLOM Cosmetics"
                blurb="Full store, custom admin, BLOM Academy course platform, and WhatsApp automation."
                image={TILE('blom')}
                ratio="4/5"
                index={0}
              />
              <WorkCard
                to="/work/cw-electronics"
                label="E-commerce + Admin"
                title="CW Electronics"
                blurb="700+ products live in under two weeks. Retail + wholesale, PayFast."
                image={TILE('cw-electronics')}
                ratio="4/3"
                index={2}
              />
            </div>
            <div className="flex flex-col gap-16 md:mt-32 md:gap-24">
              <WorkCard
                to="/work/recklessbear"
                label="Site + CRM + AI"
                title="RecklessBear Apparel"
                blurb="Quote engine, 12-stage production tracking, and an AI booking bot."
                image={TILE('recklessbear')}
                ratio="4/3"
                index={1}
              />
              <WorkCard
                to="/work/ameli"
                label="Portfolio + Lead capture"
                title="Ameli Designs"
                blurb="A fast portfolio with automated email lead capture. 4-day build."
                image={TILE('ameli')}
                ratio="4/5"
                index={3}
              />
            </div>
          </div>
        </div>
      </Panel>

      <Panel bg="white" className="px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto w-full max-w-6xl">
          <div className="mb-14">
            <Tag variant="outline" className="mb-6">
              More work
            </Tag>
            <SplitReveal
              as="h2"
              segments={[{ text: 'Smaller jobs, same' }, { text: 'care', serif: true }]}
              className="max-w-[18ch] text-[clamp(30px,5vw,56px)] font-semibold leading-[1.04] tracking-[-0.02em] text-site-ink"
            />
            <motion.p
              initial={reduced ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewport}
              transition={{ duration: 0.6, ease: EASE_ARR, delay: 0.1 }}
              className="mt-5 max-w-md text-[16px] leading-[1.65] text-site-text-body"
            >
              Service sites, internal tools, hosting and brand work I've taken on along the way.
            </motion.p>
          </div>

          <motion.div
            variants={stagger}
            initial={reduced ? false : 'hidden'}
            whileInView="visible"
            viewport={viewport}
            className="grid grid-cols-1 gap-6 sm:grid-cols-2"
          >
            {MORE.map((item) => {
              const media = (
                <>
                  {item.image && (
                    item.video && !reduced ? (
                      <WalkthroughVideo
                        src={item.video}
                        poster={item.image}
                        label={item.name + ' website walkthrough'}
                        className="mb-7"
                      />
                    ) : (
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        draggable={false}
                        className="mb-7 aspect-video w-full select-none rounded-2xl border border-site-line object-cover"
                      />
                    )
                  )}
                  <span className="block text-[14px] font-medium text-site-accent">
                    {item.type}
                  </span>
                  <h3 className="mt-2 flex items-center gap-3 text-[22px] font-semibold leading-[1.2] tracking-[-0.02em] text-site-ink md:text-[26px]">
                    {item.name}
                    {item.href && (
                      <span
                        aria-hidden="true"
                        className="text-[20px] text-site-text-muted motion-safe:transition-transform duration-200 ease-brand group-hover:translate-x-1 group-hover:text-site-accent motion-reduce:group-hover:translate-x-0"
                      >
                        →
                      </span>
                    )}
                  </h3>
                  <p className="mt-2 max-w-md text-[15px] leading-[1.55] text-site-text-body">{item.blurb}</p>
                </>
              );

              return (
                <motion.div key={item.name} variants={fadeUp}>
                  {item.href ? (
                    <Link
                      to={item.href}
                      data-cursor="view"
                      data-cursor-label="Explore"
                      className="group block rounded-2xl border border-site-line bg-white p-8 outline-none transition-colors duration-300 ease-brand hover:border-site-line-mid focus-visible:ring-2 focus-visible:ring-site-accent"
                    >
                      {media}
                    </Link>
                  ) : (
                    <div className="rounded-2xl border border-site-line bg-white p-8">{media}</div>
                  )}
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </Panel>

      <PreFooterCTA />
    </>
  );
}
