import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  Code2,
  ExternalLink,
  FolderOpen,
  Layers,
  Sparkles,
} from "lucide-react";
import { getProjectBySlug, projects, type Project } from "../components/projectsData";

type ProjectPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project not found | Awais",
    };
  }

  return {
    title: `${project.title} | Awais Portfolio`,
    description: project.description,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const hasLiveUrl = Boolean(project.liveUrl && project.liveUrl !== "#");
  const hasCodeUrl = Boolean(project.codeUrl && project.codeUrl !== "#");

  return (
    <main className="relative min-h-screen overflow-hidden bg-black px-3 py-4 text-white sm:px-6 sm:py-8">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_18%_12%,rgba(255,106,0,0.16),transparent_28%),radial-gradient(circle_at_82%_80%,rgba(255,154,61,0.1),transparent_30%),linear-gradient(135deg,#050505_0%,#0b0705_45%,#120804_100%)]" />
      <div className="pointer-events-none fixed inset-0 opacity-[0.075]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.7)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.7)_1px,transparent_1px)] bg-[size:58px_58px]" />
      </div>

      <div className="relative mx-auto w-full max-w-[1320px]">
        <article className="relative overflow-hidden rounded-[28px] border border-white/15 bg-[linear-gradient(145deg,rgba(5,5,5,0.97),rgba(11,7,5,0.95)_48%,rgba(18,8,4,0.96))] p-4 shadow-[0_30px_100px_rgba(0,0,0,0.72)] backdrop-blur sm:p-6 lg:p-8">
          <div className="pointer-events-none absolute -right-28 -top-28 h-72 w-72 rounded-full bg-[#ff6a00]/18 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-36 left-12 h-80 w-80 rounded-full bg-[#ff9a3d]/10 blur-3xl" />
          <div className="pointer-events-none absolute inset-0 rounded-[28px] bg-[linear-gradient(120deg,rgba(255,255,255,0.105),transparent_26%,transparent_74%,rgba(255,106,0,0.07))]" />

          <div className="relative z-10">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-white/65 transition-all duration-300 hover:border-[#ff6a00]/35 hover:bg-[#ff6a00]/10 hover:text-[#ff9a3d]"
            >
              <ArrowLeft className="size-4" />
              Back to projects
            </Link>

            <section className="mt-10 grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
              <div className="min-w-0">
                <span className="inline-flex items-center rounded-full border border-[#ff6a00]/25 bg-[#ff6a00]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#ff9a3d]">
                  {project.category}
                </span>

                <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-tight tracking-normal text-white sm:text-5xl lg:text-6xl">
                  {project.title}
                </h1>

                <p className="mt-6 max-w-2xl text-sm leading-7 text-white/62 sm:text-base sm:leading-8">
                  {project.overview}
                </p>

                {(hasLiveUrl || hasCodeUrl) && (
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    {hasLiveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-full border border-[#ff6a00]/35 bg-[#ff6a00]/15 px-5 py-3 text-sm font-medium text-[#ff9a3d] transition-all duration-300 hover:border-[#ff9a3d]/60 hover:bg-[#ff6a00]/22"
                      >
                        Live preview
                        <ExternalLink className="size-4" />
                      </a>
                    ) : null}

                    {hasCodeUrl ? (
                      <a
                        href={project.codeUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-medium text-white/65 transition-all duration-300 hover:border-white/20 hover:bg-white/[0.07] hover:text-white"
                      >
                        Source code
                        <Code2 className="size-4" />
                      </a>
                    ) : null}
                  </div>
                )}
              </div>

              <ProjectMockup project={project} />
            </section>

            <section className="mt-8 grid gap-5 md:grid-cols-3">
              <InfoCard
                icon={<Layers className="size-5" />}
                title="Role"
                content={project.role}
              />

              <InfoCard
                icon={<Code2 className="size-5" />}
                title="Technologies"
                content={project.technologies.join(" / ")}
              />

              <InfoCard
                icon={<Sparkles className="size-5" />}
                title="Focus"
                content={project.category}
              />
            </section>

            <section className="mt-8 grid gap-5 lg:grid-cols-3">
              <ListCard title="Key Features" items={project.features} />
              <ListCard title="Challenges" items={project.challenges} />
              <ListCard title="Results" items={project.results} />
            </section>
          </div>
        </article>
      </div>
    </main>
  );
}

function ProjectMockup({ project }: { project: Project }) {
  return (
    <div className="relative min-h-[320px] overflow-hidden rounded-[1.6rem] border border-white/10 bg-black/30 p-4 shadow-[0_24px_80px_rgba(0,0,0,0.34)] sm:min-h-[390px] sm:p-6">
      <div className="pointer-events-none absolute inset-0 opacity-[0.09]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.8)_1px,transparent_0)] bg-[size:24px_24px]" />
      </div>
      <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[#ff6a00]/16 blur-3xl" />

      <div className="relative h-full min-h-[290px] overflow-hidden rounded-[1.25rem] border border-white/10 bg-[linear-gradient(145deg,rgba(255,106,0,0.16),rgba(255,255,255,0.045),rgba(0,0,0,0.42))] shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_24px_70px_rgba(0,0,0,0.32)] sm:min-h-[340px]">
        <div className="flex h-12 items-center gap-2 border-b border-white/10 bg-black/30 px-4">
          <span className="size-2.5 rounded-full bg-[#ff6a00]" />
          <span className="size-2.5 rounded-full bg-[#ff9a3d]/70" />
          <span className="size-2.5 rounded-full bg-white/20" />
          <div className="ml-3 h-5 flex-1 rounded-full border border-white/10 bg-white/[0.04]" />
        </div>

        <div className="relative p-5 sm:p-7">
          <div className="mb-6 flex items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="h-3 w-28 rounded-full bg-white/20" />
              <div className="mt-3 h-2 w-20 rounded-full bg-[#ff6a00]/55" />
            </div>
            <div className="grid size-12 shrink-0 place-items-center rounded-2xl border border-[#ff6a00]/25 bg-[#ff6a00]/10 text-[#ff9a3d]">
              <FolderOpen className="size-6" />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-5">
            <div className="sm:col-span-3">
              <div className="flex min-h-[150px] flex-col justify-end rounded-2xl border border-white/10 bg-white/[0.055] p-4">
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#ff9a3d]">
                  {project.category}
                </p>
                <p className="mt-3 text-lg font-semibold text-white">
                  {project.title}
                </p>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-3">
                <div className="h-16 rounded-2xl border border-white/10 bg-white/[0.04]" />
                <div className="h-16 rounded-2xl border border-white/10 bg-[#ff6a00]/10" />
                <div className="h-16 rounded-2xl border border-white/10 bg-white/[0.04]" />
              </div>
            </div>

            <div className="space-y-3 sm:col-span-2">
              <div className="h-12 rounded-2xl border border-white/10 bg-white/[0.05]" />
              <div className="h-12 rounded-2xl border border-white/10 bg-white/[0.035]" />
              <div className="h-12 rounded-2xl border border-[#ff6a00]/25 bg-[#ff6a00]/10" />
              <div className="h-12 rounded-2xl border border-white/10 bg-white/[0.035]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoCard({
  icon,
  title,
  content,
}: {
  icon: React.ReactNode;
  title: string;
  content: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-[1.45rem] border border-white/10 bg-white/[0.045] p-5 shadow-[0_18px_58px_rgba(0,0,0,0.22)] backdrop-blur-2xl">
      <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[#ff6a00]/10 blur-3xl" />
      <div className="relative grid size-11 place-items-center rounded-2xl border border-[#ff6a00]/25 bg-[#ff6a00]/10 text-[#ff9a3d]">
        {icon}
      </div>
      <h2 className="relative mt-5 text-sm font-semibold uppercase tracking-[0.18em] text-white/45">
        {title}
      </h2>
      <p className="relative mt-3 text-sm leading-7 text-white/72">{content}</p>
    </div>
  );
}

function ListCard({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="relative overflow-hidden rounded-[1.45rem] border border-white/10 bg-white/[0.045] p-5 shadow-[0_18px_58px_rgba(0,0,0,0.22)] backdrop-blur-2xl">
      <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[#ff6a00]/10 blur-3xl" />
      <h2 className="relative text-xl font-semibold tracking-normal text-white">
        {title}
      </h2>
      <ul className="relative mt-5 space-y-4">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-sm leading-7 text-white/64">
            <CheckCircle2 className="mt-1 size-4 shrink-0 text-[#ff9a3d]" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
