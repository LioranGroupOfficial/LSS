import Image from "next/image";
import { createMetadata } from "@/lib/metadata";
import {
  FOUNDER_GITHUB_URL,
  FOUNDER_IMAGE_URL,
  FOUNDER_PORTFOLIO_URL,
  founderProjects,
  founderTechnicalFocus,
  GITHUB_ORG_URL,
  LIORAN_DB_URL,
  LIORAN_GROUP_URL,
  LIORAN_S3_URL,
  SITE_URL,
} from "@/lib/site";
import { PageShell } from "../components/page-shell";
import { ButtonLink, Container, Section, SectionHeading } from "../components/site-ui";

export const metadata = createMetadata({
  title: "Swaraj Puppalwar — Founder & CTO",
  description:
    "Swaraj Puppalwar is the Founder and CTO of Lioran Group, working on database systems, backend infrastructure, and developer tools.",
  path: "/founder",
});

const profileLinks = [
  { label: "GitHub profile", href: FOUNDER_GITHUB_URL },
  { label: "Lioran Group GitHub", href: GITHUB_ORG_URL },
  { label: "Professional portfolio", href: FOUNDER_PORTFOLIO_URL },
  { label: "Lioran Developer Solutions", href: SITE_URL },
  { label: "Lioran Group", href: LIORAN_GROUP_URL },
  { label: "LioranDB", href: LIORAN_DB_URL },
  { label: "Lioran S3", href: LIORAN_S3_URL },
] as const;

export default function FounderPage() {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Swaraj Puppalwar",
    jobTitle: "Founder & CTO",
    image: FOUNDER_IMAGE_URL,
    worksFor: {
      "@type": "Organization",
      name: "Lioran Developer Solutions",
      parentOrganization: {
        "@type": "Organization",
        name: "Lioran Group",
      },
    },
    sameAs: [FOUNDER_GITHUB_URL, FOUNDER_PORTFOLIO_URL],
  };

  return (
    <PageShell>
      <Section variant="canvas" className="border-b border-[var(--hairline-strong)]">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_220px] lg:items-center lg:gap-20">
            <div className="min-w-0 max-w-3xl space-y-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.88px] text-[var(--body)]">
                Founder
              </p>
              <h1 className="text-4xl font-semibold tracking-[-1.1px] text-[var(--ink)] sm:text-5xl sm:leading-[1.1]">
                Swaraj Puppalwar
              </h1>
              <p className="text-base font-medium text-[var(--ink)] sm:text-lg">
                Founder &amp; CTO, Lioran Group
              </p>
              <p className="max-w-[60ch] text-base leading-[1.65] text-[var(--body)] sm:text-lg">
                Swaraj Puppalwar is the Founder and CTO of Lioran Group, working on database systems,
                backend infrastructure, and developer tools.
              </p>
            </div>

            <div className="flex items-center gap-4 border-t border-[var(--hairline-strong)] pt-5 lg:block lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <Image
                src={FOUNDER_IMAGE_URL}
                alt="Portrait of Swaraj Puppalwar"
                width={112}
                height={112}
                className="h-20 w-20 rounded-[10px] border border-[var(--hairline-strong)] object-cover sm:h-24 sm:w-24 lg:h-28 lg:w-28"
              />
              <p className="max-w-[18ch] text-xs leading-relaxed text-[var(--body)] lg:mt-4">
                Founder &amp; CTO at Lioran Developer Solutions.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section variant="soft">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] lg:gap-20">
            <SectionHeading
              eyebrow="Current work"
              title="Engineering responsibilities"
              description="The role combines product direction with hands-on architecture, implementation, and infrastructure work."
            />
            <div className="grid gap-0 divide-y divide-[var(--hairline-strong)] border-y border-[var(--hairline-strong)]">
              {[
                "Designing and implementing database and storage systems.",
                "Developing Rust services and backend infrastructure.",
                "Working on distributed-system architecture, reliability, and recovery.",
                "Connecting infrastructure work to developer tools, cloud services, and full-stack product surfaces.",
              ].map((item) => (
                <p key={item} className="py-4 text-sm leading-relaxed text-[var(--body)] sm:text-base">
                  {item}
                </p>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section variant="canvas">
        <Container>
          <SectionHeading
            eyebrow="Selected projects"
            title="Products and infrastructure work"
            description="A short list of current projects. Each is described by its engineering scope rather than by adoption or market claims."
          />

          <div className="mt-10 divide-y divide-[var(--hairline-strong)] border-y border-[var(--hairline-strong)]">
            {founderProjects.map((project) => (
              <article key={project.name} className="grid gap-4 py-6 sm:grid-cols-[180px_minmax(0,1fr)_auto] sm:items-start sm:gap-8">
                <div>
                  <h3 className="text-base font-semibold text-[var(--ink)]">{project.name}</h3>
                  <p className="mt-1 text-xs text-[var(--body)]">{project.category}</p>
                </div>
                <p className="max-w-2xl text-sm leading-relaxed text-[var(--body)] sm:text-base">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs font-medium sm:justify-end">
                  <ButtonLink href={project.href} variant="text" external={project.href.startsWith("http")}>
                    {project.name === "LioranDB Cloud" ? "Product site" : "Project page"}
                  </ButtonLink>
                  {"externalHref" in project && project.externalHref ? (
                    <ButtonLink href={project.externalHref} variant="text" external>
                      {project.externalLabel}
                    </ButtonLink>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section variant="soft">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] lg:gap-20">
            <div>
              <SectionHeading
                eyebrow="Technical focus"
                title="Areas of engineering work"
                description="The profile is centered on the systems and product work currently being built at Lioran."
              />
              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                {founderTechnicalFocus.map((item) => (
                  <div key={item.title} className="border-l border-[var(--hairline-strong)] pl-4">
                    <h3 className="text-sm font-semibold text-[var(--ink)]">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--body)]">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <SectionHeading
                eyebrow="Links"
                title="Public work and profiles"
                description="Verified links to the company, products, and public engineering work."
              />
              <div className="mt-8 divide-y divide-[var(--hairline)] border-y border-[var(--hairline-strong)]">
                {profileLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-4 py-3 text-sm text-[var(--body)] transition-colors hover:text-[var(--ink)]"
                  >
                    <span>{link.label}</span>
                    <span aria-hidden="true" className="text-xs">
                      ↗
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Container>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </Section>
    </PageShell>
  );
}
/*
                    <span className="text-[var(--body)]">↗</span>
                  </a>
                  <a
                    href={FOUNDER_GITHUB_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-[8px] border border-[var(--hairline-strong)] bg-[var(--canvas-soft)] p-3 text-xs font-medium text-[var(--ink)] transition-colors hover:bg-[var(--surface-strong)]"
                  >
                    <span>Founder GitHub</span>
                    <span className="text-[var(--body)]">↗</span>
                  </a>
                  <a
                    href={GITHUB_ORG_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-[8px] border border-[var(--hairline-strong)] bg-[var(--canvas-soft)] p-3 text-xs font-medium text-[var(--ink)] transition-colors hover:bg-[var(--surface-strong)]"
                  >
                    <span>Lioran Group GitHub</span>
                    <span className="text-[var(--body)]">↗</span>
                  </a>
                  <a
                    href={LIORAN_GROUP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-[8px] border border-[var(--hairline-strong)] bg-[var(--canvas-soft)] p-3 text-xs font-medium text-[var(--ink)] transition-colors hover:bg-[var(--surface-strong)]"
                  >
                    <span>Lioran Group Official</span>
                    <span className="text-[var(--body)]">↗</span>
                  </a>
                  <a
                    href={FOUNDER_X_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-[8px] border border-[var(--hairline-strong)] bg-[var(--canvas-soft)] p-3 text-xs font-medium text-[var(--ink)] transition-colors hover:bg-[var(--surface-strong)] sm:col-span-2"
                  >
                    <span>X / Twitter (@PuppalwarSwaraj)</span>
                    <span className="text-[var(--body)]">↗</span>
                  </a>
                </div>
              </InfoCard>
            </div>
          </div>
        </Container>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </Section>
    </PageShell>
  );
}
*/
