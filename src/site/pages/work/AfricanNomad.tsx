import FillButton from '../../components/craft/FillButton';
import Panel from '../../components/craft/Panel';
import PreFooterCTA from '../../components/craft/PreFooterCTA';
import SplitReveal from '../../components/craft/SplitReveal';
import Tag from '../../components/craft/Tag';

const ASSETS = '/assets/clients/african-nomad';
const CLIENT_SITE = 'https://africannomad.co.za';

const WORK = [
  ['Find the right product', 'Buyers can browse by category or occasion and search by product name or code. If they need something outside the catalogue, they can send a sourcing request.'],
  ['Show where the branding goes', 'On supported products, the Branding Studio lets buyers place a logo or text on a supplier photo. They can download the preview or attach it to the quote.'],
  ['Send one request', 'The Quote List brings products, quantities and artwork together. African Nomad confirms pricing, stock and lead time before the buyer commits.'],
] as const;

export default function AfricanNomad() {
  return (
    <>
      <section className="px-6 pb-24 pt-32 md:px-10 md:pb-32 md:pt-40">
        <div className="mx-auto w-full max-w-6xl">
          <Tag variant="outline" className="mb-6">African Nomad</Tag>
          <div className="grid gap-6 lg:grid-cols-[1.4fr_0.6fr] lg:items-end lg:gap-12">
            <SplitReveal
              as="h1"
              trigger="mount"
              segments={[{ text: 'A corporate catalogue' }, { text: 'built for quotes.', serif: true }]}
              className="max-w-[15ch] text-balance text-[clamp(42px,7vw,96px)] font-semibold leading-[0.99] tracking-[-0.035em] text-site-ink"
            />
            <div className="max-w-sm">
              <p className="text-[17px] leading-[1.65] text-site-text-body">
                I built African Nomad’s website around how companies buy branded goods in bulk.
                Buyers can find products, try their branding and send their requirements in one quote request.
              </p>
              <FillButton href={CLIENT_SITE} external variant="ink" className="mt-6">
                Visit African Nomad
              </FillButton>
            </div>
          </div>

          <figure className="mt-12 md:mt-16">
            <picture>
              <source media="(max-width: 639px)" srcSet={`${ASSETS}/branding-studio-mobile.webp`} width={390} height={980} />
              <img
                src={`${ASSETS}/branding-studio.webp`}
                width={1440}
                height={1160}
                fetchPriority="high"
                alt="African Nomad Branding Studio with a golf shirt and artwork controls."
                className="h-auto w-full rounded-2xl border border-site-line md:rounded-3xl"
              />
            </picture>
            <figcaption className="mt-4 text-[14px] leading-[1.5] text-site-text-secondary">
              Branding Studio on the live site, using a supplier product photo.
            </figcaption>
          </figure>
        </div>
      </section>

      <Panel bg="offwhite" className="px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto grid w-full max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <SplitReveal
              as="h2"
              segments={[{ text: 'From product search' }, { text: 'to quote request.', serif: true }]}
              className="max-w-[16ch] text-[clamp(34px,5vw,64px)] font-semibold leading-[1.04] tracking-[-0.03em] text-site-ink"
            />
            <p className="mt-6 max-w-sm text-[17px] leading-[1.65] text-site-text-body">
              Bulk buying starts with a brief. The site helps the buyer put that brief together before it reaches African Nomad.
            </p>
          </div>

          <dl className="divide-y divide-site-line border-y border-site-line">
            {WORK.map(([title, body]) => (
              <div key={title} className="py-6">
                <dt className="text-[22px] font-semibold leading-tight tracking-[-0.02em] text-site-ink">{title}</dt>
                <dd className="mt-2 max-w-lg text-[16px] leading-[1.6] text-site-text-body">{body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Panel>

      <Panel bg="white" className="px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto w-full max-w-6xl">
          <SplitReveal
            as="h2"
            segments={[{ text: 'The quote list' }, { text: 'in use.', serif: true }]}
            className="text-[clamp(34px,5vw,64px)] font-semibold leading-[1.04] tracking-[-0.03em] text-site-ink"
          />
          <figure className="mt-10 md:mt-14">
            <picture>
              <source media="(max-width: 639px)" srcSet={`${ASSETS}/quote-list-mobile.webp`} width={390} height={342} />
              <img
                src={`${ASSETS}/quote-list.webp`}
                width={1188}
                height={400}
                loading="lazy"
                alt="African Nomad’s Quote List with an example golf shirt and its branding details."
                className="h-auto w-full rounded-2xl border border-site-line md:rounded-3xl"
              />
            </picture>
            <figcaption className="mt-4 text-[14px] leading-[1.5] text-site-text-secondary">
              A sample item added to the Quote List from Branding Studio.
            </figcaption>
          </figure>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <FillButton href={`${CLIENT_SITE}/tools/logo-mockup-generator`} external variant="ink">
              Try the Branding Studio
            </FillButton>
            <FillButton to="/portfolio" variant="ink">See more work</FillButton>
          </div>
        </div>
      </Panel>

      <PreFooterCTA />
    </>
  );
}
