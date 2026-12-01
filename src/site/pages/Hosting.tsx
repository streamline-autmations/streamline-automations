import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Panel from '../components/craft/Panel';
import Tag from '../components/craft/Tag';
import SplitReveal from '../components/craft/SplitReveal';
import FillButton from '../components/craft/FillButton';
import PreFooterCTA from '../components/craft/PreFooterCTA';
import { EASE_ARR, fadeUp, viewport } from '../lib/motion';
import { MAINTENANCE_PLANS, PRIMARY_CTA, PROJECT_FLOORS, RENT_TO_OWN } from '../data/site';

/**
 * /hosting — the pricing page. Structure (in order of business priority):
 *   1. Hero — honest quote-based framing.
 *   2. Rent-to-own — THE differentiator, so it leads. Purple-tint panel.
 *   3. Custom builds — floor prices as stacked editorial rows (hairline
 *      dividers, no columns, no feature checklists). Every project is quoted
 *      individually; the rows are anchors, not a menu.
 *   4. Maintenance retainer — single floor figure.
 * Hard rule respected throughout: floor figures only, never a side-by-side
 * tier-comparison grid.
 */
export default function Hosting() {
  return (
    <>
      <section className="bg-white px-6 pb-24 pt-28 md:px-10 md:pb-36 md:pt-40">
        <div className="mx-auto w-full max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE_ARR }}
            className="mb-7"
          >
            <Tag variant="outline">Pricing</Tag>
          </motion.div>

          <SplitReveal
            as="h1"
            trigger="mount"
            segments={[{ text: 'What it' }, { text: 'costs.', serif: true }]}
            className="max-w-[15ch] text-[clamp(44px,8vw,104px)] font-semibold leading-[0.98] tracking-[-0.02em] text-site-ink"
          />

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE_ARR, delay: 0.5 }}
            className="mt-8 max-w-xl text-[17px] leading-[1.65] text-site-text-body"
          >
            I quote each build individually. These starting prices give you a sense of what to budget.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE_ARR, delay: 0.6 }}
            className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4"
          >
            <FillButton to={PRIMARY_CTA.href} variant="ink">
              {PRIMARY_CTA.label}
            </FillButton>
            <nav aria-label="Pricing sections" className="flex flex-wrap items-center gap-x-5">
              {[
                ['#rent-to-own', 'Rent to own'],
                ['#buy-outright', 'Buy outright'],
                ['#maintenance', 'Maintenance'],
              ].map(([to, label]) => (
                <Link key={to} to={to} className="inline-flex min-h-11 items-center text-[16px] font-medium text-site-ink underline decoration-site-line-mid underline-offset-4 hover:text-site-accent focus-visible:outline-site-accent">
                  {label}
                </Link>
              ))}
            </nav>
          </motion.div>
        </div>
      </section>

      <Panel bg="accent" id="rent-to-own" className="scroll-mt-20 px-6 py-28 md:px-10 md:py-36">
        <div className="mx-auto grid w-full max-w-6xl gap-y-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-x-16">
          <SplitReveal
            as="h2"
            segments={[{ text: 'Rent to own' }, { text: 'your website.', serif: true }]}
            className="max-w-[14ch] text-[clamp(38px,5.5vw,72px)] font-semibold leading-[0.98] tracking-[-0.03em] text-site-ink"
          />

          <dl className="divide-y divide-site-ink/10 border-y border-site-ink/10">
            {RENT_TO_OWN.terms.map(({ when, description }) => (
              <div key={when} className="grid gap-2 py-5 sm:grid-cols-[10rem_1fr] sm:gap-5 md:py-6">
                <dt className="text-[18px] font-semibold leading-[1.4] text-site-ink">{when}</dt>
                <dd className="text-[16px] leading-[1.55] text-site-text-body">{description}</dd>
              </div>
            ))}
          </dl>

          <div className="rounded-[2rem] border border-site-line bg-white px-7 py-8 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center lg:px-10 lg:py-12">
            <p className="text-[clamp(28px,3vw,42px)] font-semibold leading-[1.06] tracking-[-0.035em] text-site-ink">
              {RENT_TO_OWN.floor}
            </p>
            <p className="mt-4 max-w-[32ch] text-[16px] leading-[1.55] text-site-text-body">
              I’ll confirm the scope and monthly price on a free call.
            </p>
            <FillButton to={PRIMARY_CTA.href} variant="ink" className="mt-7">
              {PRIMARY_CTA.label}
            </FillButton>
          </div>
        </div>
      </Panel>

      {/* ── Custom builds — floor prices as editorial rows, not a grid ── */}
      <Panel bg="white" id="buy-outright" className="scroll-mt-20 px-6 py-28 md:px-10 md:py-36">
        <div className="mx-auto w-full max-w-6xl">
          <SplitReveal
            as="h2"
            segments={[{ text: 'Rather own it' }, { text: 'outright?', serif: true }]}
            className="max-w-[16ch] text-[clamp(34px,5vw,64px)] font-semibold leading-[1.02] tracking-[-0.02em] text-site-ink"
          />
          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            className="mt-6 max-w-xl text-[16px] leading-[1.65] text-site-text-body"
          >
            One quote, one invoice, yours from day one. Where builds usually start:
          </motion.p>

          <div className="mt-16 md:mt-20">
            {PROJECT_FLOORS.map((row, i) => (
              <motion.div
                key={row.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.65, ease: EASE_ARR, delay: i * 0.06 }}
                className="flex flex-col gap-3 border-t border-site-line py-9 sm:flex-row sm:items-baseline sm:justify-between sm:gap-10 md:py-12"
              >
                <div className="max-w-xl">
                  <h3 className="text-[clamp(24px,3.2vw,40px)] font-semibold leading-[1.1] tracking-[-0.025em] text-site-ink">
                    {row.title}
                  </h3>
                  <p className="mt-3 text-[15.5px] leading-[1.6] text-site-text-body">{row.desc}</p>
                </div>
                <p className="shrink-0 text-[clamp(22px,2.8vw,34px)] font-semibold tracking-[-0.02em] text-site-ink">
                  {row.floor}
                </p>
              </motion.div>
            ))}
            <div className="border-t border-site-line" />
          </div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            className="mt-12 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-10"
          >
            <FillButton to={PRIMARY_CTA.href} variant="ink">
              {PRIMARY_CTA.label}
            </FillButton>
            <p className="max-w-md text-[14px] leading-[1.6] text-site-text-secondary">
              Starting points, not fixed quotes — your build is scoped properly on the call before
              work starts.
            </p>
          </motion.div>
        </div>
      </Panel>

      {/* ── Maintenance retainer ── */}
      <Panel bg="offwhite" id="maintenance" className="scroll-mt-20 px-6 py-28 md:px-10 md:py-32">
        <div className="mx-auto grid w-full max-w-6xl gap-12 md:grid-cols-[0.9fr_1.1fr] md:items-start">
          <div>
            <SplitReveal
              as="h2"
              segments={[{ text: 'Keep the site' }, { text: 'looked after.', serif: true }]}
              className="max-w-[15ch] text-[clamp(34px,5vw,64px)] font-semibold leading-[1.02] tracking-[-0.02em] text-site-ink"
            />
            <p className="mt-6 max-w-md text-[16px] leading-[1.65] text-site-text-body">
              Useful for hosting, updates, small changes, support and ongoing improvements after the
              build is live.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewport}
            transition={{ duration: 0.6, ease: EASE_ARR }}
            className="grid gap-4 rounded-2xl border border-site-line bg-white p-6 sm:grid-cols-[1fr_auto] sm:items-center"
          >
            <div>
              <h3 className="text-[20px] font-semibold tracking-[-0.02em] text-site-ink">Maintenance retainer</h3>
              <p className="mt-2 max-w-xl text-[14.5px] leading-[1.55] text-site-text-body">
                {MAINTENANCE_PLANS.description}
              </p>
            </div>
            <p className="text-[22px] font-semibold tracking-[-0.02em] text-site-ink">{MAINTENANCE_PLANS.floor}</p>
          </motion.div>
        </div>
      </Panel>

      <PreFooterCTA />
    </>
  );
}
