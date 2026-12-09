import { site } from "@/config/site";
import { DashboardPreview } from "@/components/dashboard-preview";
import { StartProjectLink } from "@/components/start-project-link";

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="relative min-w-0 overflow-hidden">
      <div className="hero-glow" aria-hidden="true" />
      <div className="relative mx-auto grid w-full min-w-0 max-w-6xl grid-cols-1 items-center gap-12 px-4 py-16 md:grid-cols-2 md:py-24">
        <div>
          <p className="text-sm font-medium text-muted">Early access</p>
          <h1
            id="hero-heading"
            className="mt-3 text-balance text-4xl font-semibold tracking-tight text-text sm:text-5xl"
          >
            PostgreSQL for your app, with an API and a SQL console
          </h1>
          <p className="mt-4 max-w-xl text-base leading-7 text-muted sm:text-lg">{site.description}</p>
          <div className="mt-8">
            <StartProjectLink />
          </div>
        </div>
        <DashboardPreview />
      </div>
    </section>
  );
}
