import { Code2, Layers, Monitor, Sparkles } from "lucide-react";
import type { Project } from "./projectsData";

type ProjectPreviewMockupProps = {
  project?: Project;
  compact?: boolean;
};

const previewBars = ["w-9/12", "w-7/12", "w-10/12"];

export default function ProjectPreviewMockup({
  project,
  compact = false,
}: ProjectPreviewMockupProps) {
  return (
    <div className="group/mockup relative h-full min-h-[260px] overflow-hidden rounded-[24px] border border-white/15 bg-[linear-gradient(145deg,rgba(255,255,255,0.09),rgba(255,255,255,0.035))] p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.09),0_24px_70px_rgba(0,0,0,0.34)] backdrop-blur-2xl sm:p-4">
      <div className="pointer-events-none absolute -right-20 -top-24 h-56 w-56 rounded-full bg-[#ff6a00]/25 blur-3xl transition-transform duration-500 group-hover/mockup:scale-110" />
      <div className="pointer-events-none absolute -bottom-24 left-2 h-52 w-52 rounded-full bg-[#ff9a3d]/12 blur-3xl" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:34px_34px] opacity-35" />

      <div className="relative flex h-full min-h-[232px] flex-col overflow-hidden rounded-[18px] border border-white/15 bg-[#070707]/90 shadow-[0_22px_80px_rgba(0,0,0,0.42)]">
        <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.04] px-4 py-3">
          <div className="flex gap-2">
            <span className="size-2.5 rounded-full bg-[#ff6a00]" />
            <span className="size-2.5 rounded-full bg-[#ff9a3d]/80" />
            <span className="size-2.5 rounded-full bg-white/25" />
          </div>
          <div className="h-2 w-28 rounded-full bg-white/10" />
        </div>

        <div className="relative grid flex-1 gap-4 p-4 sm:grid-cols-[1.1fr_0.9fr] sm:p-5">
          <div className="flex min-w-0 flex-col justify-between gap-5 rounded-2xl border border-[#ff6a00]/25 bg-[radial-gradient(circle_at_20%_20%,rgba(255,106,0,0.22),transparent_34%),linear-gradient(145deg,rgba(255,106,0,0.12),rgba(255,255,255,0.035))] p-4 shadow-[0_0_36px_rgba(255,106,0,0.12)]">
            <div>
              <span className="inline-flex rounded-full border border-[#ff9a3d]/30 bg-[#ff6a00]/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#ff9a3d]">
                {project?.category ?? "Project Lab"}
              </span>
              <div className="mt-5 space-y-2.5">
                {previewBars.map((width) => (
                  <div
                    key={width}
                    className={`h-2.5 rounded-full bg-white/15 ${width}`}
                  />
                ))}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {[Monitor, Layers, Sparkles].map((Icon, index) => (
                <div
                  key={index}
                  className="grid aspect-square place-items-center rounded-xl border border-white/10 bg-black/35 text-[#ff9a3d]"
                >
                  <Icon className="size-4" />
                </div>
              ))}
            </div>
          </div>

          <div className="grid min-w-0 gap-3">
            <div className="rounded-2xl border border-white/10 bg-white/[0.055] p-4">
              <div className="mb-4 flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-xl bg-[#ff6a00]/15 text-[#ff9a3d]">
                  <Code2 className="size-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="mb-2 h-2 w-8/12 rounded-full bg-white/18" />
                  <div className="h-2 w-5/12 rounded-full bg-white/10" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {[72, 54, 86, 64].map((width) => (
                  <span
                    key={width}
                    className="h-8 rounded-xl border border-white/10 bg-white/[0.045]"
                    style={{ width: `${width}%` }}
                  />
                ))}
              </div>
            </div>

            <div className="relative flex min-h-24 items-end overflow-hidden rounded-2xl border border-white/10 bg-white/[0.045] p-4">
              <div className="absolute inset-x-4 bottom-4 flex items-end gap-2">
                {[38, 72, 50, 88, 62].map((height, index) => (
                  <span
                    key={`${height}-${index}`}
                    className="flex-1 rounded-t-lg bg-gradient-to-t from-[#ff6a00]/50 to-[#ff9a3d]/80"
                    style={{ height: `${height}px` }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {!compact ? (
          <div className="relative border-t border-white/10 px-4 py-3 text-xs text-white/45">
            {project?.title ?? "Responsive interface preview"}
          </div>
        ) : null}
      </div>
    </div>
  );
}
