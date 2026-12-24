import { Link } from 'react-router-dom';
import FillButton from '../../components/craft/FillButton';
import Panel from '../../components/craft/Panel';
import PreFooterCTA from '../../components/craft/PreFooterCTA';
import SplitReveal from '../../components/craft/SplitReveal';

const ASSETS = '/assets/clients/african-nomad';
const CLIENT_SITE = 'https://africannomad.co.za';

export default function AfricanNomad() {
  return (
    <>
      <section className="px-6 pb-24 pt-24 md:px-10 md:pb-32 md:pt-32">
        <div className="mx-auto w-full max-w-6xl">
          <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-3 text-[15px] md:mb-8">
            <Link to="/portfolio" className="inline-flex min-h-11 items-center text-site-text-secondary underline-offset-4 hover:text-site-accent hover:underline focus-visible:outline-site-accent">
              Portfolio
            </Link>
            <span aria-hidden="true" className="text-site-text-secondary">/</span>
            <span aria-current="page" className="font-medium text-site-ink">African Nomad</span>
          </nav>
          <div className="grid gap-5 lg:grid-cols-[1.25fr_0.75fr] lg:items-end lg:gap-12">
            <SplitReveal
              as="h1"
              trigger="mount"
              segments={[{ text: 'A catalogue for' }, { text: 'branded goods.', serif: true }]}
              className="max-w-[15ch] text-balance text-[clamp(42px,6.5vw,88px)] font-semibold leading-[0.99] tracking-[-0.035em] text-site-ink"
            />
            <div className="max-w-md">
              <p className="text-[17px] leading-[1.65] text-site-text-body">
                I built African Nomad’s catalogue and Branding Studio so a buyer can show exactly what they want quoted, down to the logo on the front of a bag. I’m also involved in the African Nomad business.
              </p>
              <a href={CLIENT_SITE} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-11 items-center gap-2 font-semibold text-site-ink underline underline-offset-4 hover:text-site-accent focus-visible:outline-site-accent">
                Visit African Nomad <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <figure className="mt-8 md:mt-12">
            <picture>
              <source media="(max-width: 639px)" srcSet={ASSETS + '/branding-studio-mobile.webp'} width={390} height={640} />
              <img
                src={ASSETS + '/branding-studio.webp'}
                width={1280}
                height={809}
                fetchPriority="high"
                alt="African Nomad’s emblem on the front of a cotton tote, selected for resizing in Branding Studio."
                className="mx-auto h-auto w-full max-w-sm rounded-2xl border border-site-line sm:max-w-none md:rounded-3xl"
              />
            </picture>
            <figcaption className="mx-auto mt-3 max-w-sm text-[14px] leading-[1.5] text-site-text-secondary sm:max-w-none">
              I placed African Nomad’s emblem on a supplier photo in the live editor.
            </figcaption>
          </figure>
        </div>
      </section>

      <Panel bg="offwhite" className="px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto grid w-full max-w-5xl items-center gap-10 md:grid-cols-[1.15fr_0.85fr] md:gap-20">
          <div>
            <SplitReveal
              as="h2"
              segments={[{ text: 'Find the right' }, { text: 'tote.', serif: true }]}
              className="max-w-[15ch] text-[clamp(34px,5vw,64px)] font-semibold leading-[1.04] tracking-[-0.03em] text-site-ink"
            />
            <p className="mt-5 max-w-md text-[17px] leading-[1.65] text-site-text-body">
              Buyers can browse by category or occasion. On a phone, opening Bags, Travel &amp; Coolers reveals the tote range. A returning buyer can search for the same bag by its reference, AN-BAG-022.
            </p>
            <FillButton href={CLIENT_SITE + '/categories/bags-travel-coolers/totes-drawstring-bags'} external className="mt-6">
              Browse the totes
            </FillButton>
          </div>
          <img
            src={ASSETS + '/catalogue-menu.webp'}
            width={780}
            height={1156}
            loading="lazy"
            alt="African Nomad’s mobile category menu open to Bags, Travel & Coolers, including Totes & Drawstring Bags."
            className="mx-auto h-auto w-full max-w-xs rounded-2xl border border-site-line md:max-w-sm"
          />
        </div>
      </Panel>

      <Panel bg="white" className="px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto w-full max-w-5xl">
          <SplitReveal
            as="h2"
            segments={[{ text: 'From artwork' }, { text: 'to quote.', serif: true }]}
            className="text-[clamp(34px,5vw,64px)] font-semibold leading-[1.04] tracking-[-0.03em] text-site-ink"
          />
          <p className="mt-5 max-w-xl text-[17px] leading-[1.65] text-site-text-body">
            I added 50 totes to the Quote List. It carried over the product reference, screen printing and the logo’s position and size. African Nomad confirms the final artwork, availability and price with the buyer.
          </p>
          <figure className="mt-8 md:mt-12">
            <div className="rounded-2xl border border-site-line bg-site-offwhite p-5 md:rounded-3xl md:p-10">
              <picture>
                <source media="(max-width: 639px)" srcSet={ASSETS + '/quote-list-mobile.webp'} width={254} height={411} />
                <img
                  src={ASSETS + '/quote-list.webp'}
                  width={792}
                  height={293}
                  loading="lazy"
                  alt="Quote List entry for 50 natural cotton shopper bags with screen printing and front-panel artwork notes."
                  className="mx-auto h-auto w-full max-w-[254px] sm:max-w-3xl"
                />
              </picture>
            </div>
            <figcaption className="mt-3 text-[14px] leading-[1.5] text-site-text-secondary">
              Sample quote list saved on my device.
            </figcaption>
          </figure>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <FillButton href={CLIENT_SITE + '/tools/logo-mockup-generator'} external>Try the Branding Studio</FillButton>
            <Link to="/contact" className="inline-flex min-h-11 items-center font-semibold text-site-ink underline decoration-site-line-mid underline-offset-4 hover:text-site-accent focus-visible:outline-site-accent">
              Discuss a catalogue for my business
            </Link>
          </div>
        </div>
      </Panel>

      <PreFooterCTA />
    </>
  );
}
