import SEO from '../../../../components/seo/SEO';
import FillButton from '../../../components/craft/FillButton';
import Panel from '../../../components/craft/Panel';
import SplitReveal, { type Segment } from '../../../components/craft/SplitReveal';
import Tag from '../../../components/craft/Tag';
import quoteList from './assets/african-nomad-quote-list.webp';
import quoteListMobile from './assets/african-nomad-quote-list-mobile.webp';
import issuingSignIn from './assets/african-nomad-gift-issuing-sign-in.webp';

type ProjectKey = 'catalogue' | 'giftIssuing';

interface Capture {
  src: string;
  width: number;
  height: number;
}

interface Showcase {
  name: string;
  title: Segment[];
  intro: string;
  image: Capture & { mobile?: Capture; alt: string; caption: string };
  workflowTitle: string;
  workflow: ReadonlyArray<readonly [label: string, description: string]>;
  missingScreens: readonly string[];
}

const SHOWCASES: Record<ProjectKey, Showcase> = {
  catalogue: {
    name: 'African Nomad · Catalogue and Branding Studio',
    title: [{ text: 'A corporate catalogue' }, { text: 'built for quotes.', serif: true }],
    intro: 'I built a site where buyers can find products, preview their branding and send African Nomad a brief for a quote.',
    image: {
      src: quoteList,
      width: 1440,
      height: 950,
      mobile: { src: quoteListMobile, width: 375, height: 740 },
      alt: 'African Nomad’s Quote List screen with the option to browse products or request sourcing.',
      caption: 'The Quote List before a buyer adds their first item.',
    },
    workflowTitle: 'From product search to quote request',
    workflow: [
      ['Browse the catalogue', 'Buyers can search and filter by product type, then add the items and quantities they need to a Quote List.'],
      ['Try the Branding Studio', 'Buyers can place a logo or text on supported products, download a preview or attach the design to the quote request.'],
      ['Send the brief', 'A buyer can send the list with artwork and request details or ask African Nomad to source something outside the catalogue.'],
    ],
    missingScreens: [
      'Catalogue homepage with approved product photography',
      'Branding Studio editor with a verified product photo',
    ],
  },
  giftIssuing: {
    name: 'African Nomad · Gift issuing for NSA Mining',
    title: [{ text: 'From employee lookup' }, { text: 'to printed slip.', serif: true }],
    intro: 'I built a staff tool for gift distribution. Staff can find an employee, check what they can collect and record the handover at the issuing desk.',
    image: {
      src: issuingSignIn,
      width: 520,
      height: 440,
      alt: 'Staff sign-in screen for the Gift Issuing System.',
      caption: 'Staff sign in before opening an issuing session.',
    },
    workflowTitle: 'At the issuing desk',
    workflow: [
      ['Look up the employee', 'Staff search for an employee in the selected issuing session and check which gifts the employee can collect.'],
      ['Record the handover', 'Staff select the gifts handed out, save the issue and print a slip. They can find the saved issue if they need to print the slip again.'],
      ['Review distribution', 'Reports show what has been issued and what is still due for the selected session.'],
    ],
    missingScreens: [
      'Employee lookup and gift eligibility with identifying details removed',
      'Saved issue and thermal slip with identifying details removed',
      'Distribution report with employee details removed',
    ],
  },
};

export default function DraftShowcase({ project }: { project: ProjectKey }) {
  const { name, title, intro, image, workflowTitle, workflow, missingScreens } = SHOWCASES[project];
  const compactCover = project === 'giftIssuing';

  return (
    <>
      <SEO title={`${name} (draft)`} description={intro} noindex canonical={false} />

      <section className="px-6 pb-24 pt-32 md:px-10 md:pb-32 md:pt-40">
        <div className={`mx-auto w-full max-w-6xl ${compactCover ? 'md:grid md:grid-cols-[1.15fr_0.85fr] md:items-center md:gap-12' : ''}`}>
          <div>
            <Tag variant="outline" className="mb-6">Draft showcase</Tag>
            <p className="mb-4 text-[17px] font-medium text-site-text-body">{name}</p>
            <SplitReveal
              as="h1"
              trigger="mount"
              segments={title}
              className="max-w-[18ch] text-balance text-[clamp(42px,7.5vw,96px)] font-semibold leading-[0.99] tracking-[-0.03em] text-site-ink"
            />
            <p className="mt-7 max-w-xl text-[17px] leading-[1.65] text-site-text-body md:text-[19px]">{intro}</p>
          </div>

          <figure className={`mt-12 ${compactCover ? 'max-w-[32.5rem] md:mt-0' : 'md:mt-16'}`}>
            <picture>
              {image.mobile && (
                <source
                  media="(max-width: 639px)"
                  srcSet={image.mobile.src}
                  width={image.mobile.width}
                  height={image.mobile.height}
                />
              )}
              <img
                src={image.src}
                width={image.width}
                height={image.height}
                alt={image.alt}
                className="h-auto w-full rounded-2xl border border-site-line md:rounded-3xl"
              />
            </picture>
            <figcaption className="mt-3 text-[14px] leading-[1.5] text-site-text-secondary">{image.caption}</figcaption>
          </figure>
        </div>
      </section>

      <Panel bg="offwhite" className="px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto grid w-full max-w-6xl gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
          <SplitReveal
            as="h2"
            segments={[{ text: workflowTitle }]}
            className="max-w-[15ch] text-balance text-[clamp(36px,5.5vw,64px)] font-semibold leading-[1.02] tracking-[-0.03em] text-site-ink"
          />

          <dl className="divide-y divide-site-line border-y border-site-line">
            {workflow.map(([label, description]) => (
              <div key={label} className="py-6">
                <dt className="text-[22px] font-semibold leading-tight tracking-[-0.02em] text-site-ink">{label}</dt>
                <dd className="mt-2 max-w-lg text-[16px] leading-[1.6] text-site-text-body">{description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Panel>

      <Panel className="px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto grid w-full max-w-6xl gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
          <div>
            <h2 className="text-[clamp(28px,4vw,44px)] font-semibold leading-tight tracking-[-0.02em] text-site-ink">Screens to add</h2>
            <FillButton to="/portfolio" variant="ink" className="mt-6">Back to portfolio</FillButton>
          </div>
          <ul className="divide-y divide-site-line border-y border-site-line">
            {missingScreens.map((screen) => (
              <li key={screen} className="py-4 text-[16px] leading-[1.6] text-site-text-body">{screen}</li>
            ))}
          </ul>
        </div>
      </Panel>
    </>
  );
}
