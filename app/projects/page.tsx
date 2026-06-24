import FeaturedProject from "./components/FeaturedProject";
import ProjectsCTA from "./components/ProjectsCTA";
import ProjectsGrid from "./components/ProjectsGrid";
import ProjectsPageHero from "./components/ProjectsPageHero";
import ProjectsNavbar from "./components/ProjectsNavbar";
import { projects, type Project } from "./components/projectsData";

type ProjectsPageProps = {
  searchParams?: Promise<{
    category?: string;
  }>;
};

const validFilters = ["all", "full-stack", "frontend", "ui-design"] as const;
type ProjectFilter = (typeof validFilters)[number];

function normalizeFilter(category?: string): ProjectFilter {
  if (validFilters.includes(category as ProjectFilter)) {
    return category as ProjectFilter;
  }

  return "all";
}

function projectMatchesFilter(project: Project, filter: ProjectFilter) {
  if (filter === "all") {
    return true;
  }

  if (filter === "full-stack") {
    return project.category === "Full Stack";
  }

  if (filter === "frontend") {
    return project.category === "Frontend";
  }

  return ["UI Design", "UI/UX"].includes(project.category);
}

export default async function ProjectsPage({ searchParams }: ProjectsPageProps) {
  const params = await searchParams;
  const activeFilter = normalizeFilter(params?.category);
  const featuredProject = projects[0];
  const galleryProjects =
    activeFilter === "all"
      ? projects.filter((project) => project.slug !== featuredProject.slug)
      : projects.filter((project) => projectMatchesFilter(project, activeFilter));

  return (
    <main className="relative min-h-screen overflow-hidden bg-black px-3 py-4 text-white sm:px-6 sm:py-8">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_22%_12%,rgba(255,106,0,0.14),transparent_28%),radial-gradient(circle_at_78%_78%,rgba(255,154,61,0.1),transparent_30%),linear-gradient(135deg,#050505_0%,#0b0705_45%,#120804_100%)]" />
      <div className="pointer-events-none fixed inset-0 opacity-[0.08]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.7)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.7)_1px,transparent_1px)] bg-[size:58px_58px]" />
      </div>
      <div className="pointer-events-none fixed inset-0 opacity-[0.12] [background-image:radial-gradient(rgba(255,154,61,0.55)_1px,transparent_1px)] [background-size:22px_22px]" />

      <div className="relative mx-auto w-full max-w-[1320px]">
        <div className="relative overflow-hidden rounded-[28px] border border-white/15 bg-[linear-gradient(145deg,rgba(5,5,5,0.97),rgba(11,7,5,0.95)_48%,rgba(18,8,4,0.96))] p-4 shadow-[0_30px_100px_rgba(0,0,0,0.72)] backdrop-blur sm:p-6 lg:p-7">
          <div className="pointer-events-none absolute -right-28 -top-28 h-72 w-72 rounded-full bg-[#ff6a00]/18 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-36 left-12 h-80 w-80 rounded-full bg-[#ff9a3d]/10 blur-3xl" />
          <div className="pointer-events-none absolute inset-0 rounded-[28px] bg-[linear-gradient(120deg,rgba(255,255,255,0.105),transparent_26%,transparent_74%,rgba(255,106,0,0.07))]" />

          <ProjectsNavbar />

          <ProjectsPageHero
            featuredProject={featuredProject}
            projectCount={projects.length}
          />
          <FeaturedProject project={featuredProject} />
          <ProjectsGrid
            projects={galleryProjects}
            activeFilter={activeFilter}
          />
          <ProjectsCTA />
        </div>
      </div>
    </main>
  );
}
