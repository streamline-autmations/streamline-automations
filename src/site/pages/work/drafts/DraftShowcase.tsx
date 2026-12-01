import SEO from '../../../../components/seo/SEO';
import FillButton from '../../../components/craft/FillButton';
import Panel from '../../../components/craft/Panel';
import SplitReveal from '../../../components/craft/SplitReveal';
import Tag from '../../../components/craft/Tag';
import issuingSignIn from './assets/african-nomad-gift-issuing-sign-in.webp';

const SHOWCASE = {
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
} as const;

export default function DraftShowcase() {
  const { name, title, intro, image, workflowTitle, workflow, missingScreens } = SHOWCASE;

  return (
    <>
      <SEO title={`${name} (draft)`} description={intro} noindex canonical={false} />

      <section className="px-6 pb-24 pt-32 md:px-10 md:pb-32 md:pt-40">
        <div className="mx-auto w-full max-w-6xl md:grid md:grid-cols-[1.15fr_0.85fr] md:items-center md:gap-12">
          <div>
            <Tag variant="outline" className="mb-6">Draft showcase</Tag>
            <p className="mb-4 text-[17px] font-medium text-site-text-body">{name}</p>
            <SplitReveal
              as="h1"
              trigger="mount"
              segments={[...title]}
              className="max-w-[18ch] text-balance text-[clamp(42px,7.5vw,96px)] font-semibold leading-[0.99] tracking-[-0.03em] text-site-ink"
            />
            <p className="mt-7 max-w-xl text-[17px] leading-[1.65] text-site-text-body md:text-[19px]">{intro}</p>
          </div>

          <figure className="mt-12 max-w-[32.5rem] md:mt-0">
            <img
              src={image.src}
              width={image.width}
              height={image.height}
              alt={image.alt}
              className="h-auto w-full rounded-2xl border border-site-line md:rounded-3xl"
            />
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
