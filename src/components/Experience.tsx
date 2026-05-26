import { ArrowUpRight } from "lucide-react";
import { OrgLogo } from "@/components/OrgLogo";
import { profile, type ExperienceItem } from "@/data/profile";
import { Section, SectionHeading } from "@/components/Navbar";
import { Timeline } from "@/components/ui/aceternity";
import { FadeIn } from "@/components/ui/fade-in";

function ExperienceCard({ job }: { job: ExperienceItem }) {
  const hasMultipleRoles = job.roles.length > 1;

  return (
    <div className="rounded-2xl border border-border bg-card/60 p-6 backdrop-blur-sm md:p-8">
      <div className="mb-6 flex items-start gap-4">
        {job.logo && (
          <OrgLogo src={job.logo} alt={job.company} size="md" />
        )}
        <div className="min-w-0 flex-1">
          <h4 className="text-lg font-bold text-foreground">{job.company}</h4>
          <p className="text-sm text-muted-foreground">{job.location}</p>
          {hasMultipleRoles && (
            <p className="mt-1 text-xs font-medium text-accent">
              {job.roles.length} roles · {job.period}
            </p>
          )}
        </div>
      </div>

      <div>
        {job.roles.map((role, index) => {
          const isPromotion =
            hasMultipleRoles &&
            index > 0 &&
            (index !== job.roles.length - 1 || job.roles.length === 2);
          const isLast = index === job.roles.length - 1;

          return (
            <div
              key={`${role.title}-${role.period}`}
              className={hasMultipleRoles ? "relative pl-6" : undefined}
            >
              {hasMultipleRoles && (
                <>
                  <div
                    className={`absolute left-[7px] top-0 w-px bg-border ${isLast ? "h-5" : "bottom-0"}`}
                  />
                  <div className="absolute left-0 top-1.5 h-3.5 w-3.5 rounded-full border-2 border-accent bg-background" />
                </>
              )}

              <div className={!isLast && hasMultipleRoles ? "pb-6" : undefined}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h5 className="font-semibold text-foreground">{role.title}</h5>
                    {isPromotion && (
                      <span className="inline-flex items-center gap-0.5 rounded-full border border-accent/30 bg-accent/10 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-accent">
                        <ArrowUpRight className="h-3 w-3" />
                        Promotion
                      </span>
                    )}
                  </div>
                  <span className="shrink-0 text-xs font-medium text-muted-foreground">
                    {role.period}
                  </span>
                </div>

                <ul className="mt-3 space-y-2">
                  {role.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2 text-sm text-muted-foreground"
                    >
                      <span className="mt-0.5 shrink-0 text-accent">•</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function Experience() {
  const timelineData = profile.experience.map((job) => ({
    title: job.period,
    content: <ExperienceCard job={job} />,
  }));

  return (
    <Section id="experience" className="bg-muted/30">
      <FadeIn>
        <SectionHeading
          eyebrow="Career"
          title="Work Experience"
          description="A journey across consulting and product engineering — building systems that matter."
        />
      </FadeIn>
      <FadeIn delay={0.15}>
        <Timeline data={timelineData} />
      </FadeIn>
    </Section>
  );
}
