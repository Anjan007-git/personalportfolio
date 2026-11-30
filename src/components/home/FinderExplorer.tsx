"use client";

import { useState } from "react";
import {
  Folder,
  ChevronLeft,
  Briefcase,
  Award,
  User,
  Cpu,
  Maximize2,
  Minimize2,
} from "lucide-react";
import { PROFILE, SKILL_FOLDERS, SkillFolder } from "@/data/portfolio";

type SidebarTab = "skills" | "experience" | "highlights" | "about";

export function FinderExplorer() {
  const [activeTab, setActiveTab] = useState<SidebarTab>("skills");
  const [selectedFolderId, setSelectedFolderId] = useState<string>(SKILL_FOLDERS[0].id);
  const [openFolder, setOpenFolder] = useState<SkillFolder | null>(null);
  const [expanded, setExpanded] = useState(false);

  const handleFolderDoubleClick = (folder: SkillFolder) => {
    setOpenFolder(folder);
    setSelectedFolderId(folder.id);
  };

  return (
    <section
      id="desktop"
      data-tone="ink"
      className="tone-ink relative overflow-hidden border-t border-white/10 py-[clamp(4rem,9vw,8rem)]"
    >
      {/* Subtle Wallpaper Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20 bg-cover bg-center"
        style={{ backgroundImage: "url('/desktop/wallpaper.webp')" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-[#0a0a0a]/60 to-[#0a0a0a]"
      />

      <div className="wrap relative z-10">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="text-meta text-muted">(02) Interactive Skills Explorer</span>
            <h2 className="mt-3 text-[clamp(2rem,4.5vw,4rem)] font-medium leading-[1.02] tracking-tight">
              Disciplines &amp;{" "}
              <span className="accent-serif text-[#e8363c]">toolkit.</span>
            </h2>
          </div>
          <p className="max-w-[36ch] text-sm text-white/65">
            Double-click any folder (or tap on mobile) to inspect verified technologies, experience, and highlights.
          </p>
        </div>

        {/* macOS Finder Window */}
        <div
          className={`mx-auto overflow-hidden rounded-card border border-white/15 bg-[#161618]/95 shadow-2xl backdrop-blur-xl transition-all duration-300 ${
            expanded ? "max-w-full" : "max-w-6xl"
          }`}
        >
          {/* Window Title Bar */}
          <div className="flex items-center justify-between border-b border-white/10 bg-[#1e1e21] px-4 py-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Reset Finder view"
                onClick={() => {
                  setActiveTab("skills");
                  setOpenFolder(null);
                }}
                className="size-3 rounded-full bg-[#ff5f57] transition-opacity hover:opacity-80"
              />
              <button
                type="button"
                aria-label="Collapse window"
                onClick={() => setExpanded(false)}
                className="size-3 rounded-full bg-[#febc2e] transition-opacity hover:opacity-80"
              />
              <button
                type="button"
                aria-label="Expand window"
                onClick={() => setExpanded((v) => !v)}
                className="size-3 rounded-full bg-[#28c840] transition-opacity hover:opacity-80"
              />
            </div>

            <div className="flex items-center gap-2 text-xs font-medium text-white/80">
              {openFolder && activeTab === "skills" && (
                <button
                  type="button"
                  onClick={() => setOpenFolder(null)}
                  className="inline-flex items-center gap-1 rounded-md bg-white/10 px-2 py-0.5 text-white hover:bg-white/20"
                >
                  <ChevronLeft className="size-3.5" />
                  <span>Back</span>
                </button>
              )}
              <span className="font-mono text-[0.7rem] tracking-wider uppercase text-white/65">
                {activeTab === "skills"
                  ? openFolder
                    ? `Finder / Skills / ${openFolder.name}`
                    : "Finder / Skills (09)"
                  : `Finder / ${activeTab}`}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              aria-label={expanded ? "Restore window size" : "Maximize window"}
              className="hidden text-white/50 hover:text-white sm:inline-flex"
            >
              {expanded ? <Minimize2 className="size-3.5" /> : <Maximize2 className="size-3.5" />}
            </button>
          </div>

          {/* Window Body */}
          <div className="grid min-h-[28rem] md:grid-cols-[220px_1fr]">
            {/* Sidebar */}
            <aside className="border-b border-white/10 bg-[#121214]/90 p-3 md:border-b-0 md:border-r">
              <p className="mb-2 px-2.5 text-[0.6875rem] font-semibold uppercase tracking-wider text-white/40">
                Favorites
              </p>
              <nav className="flex flex-row gap-1 overflow-x-auto md:flex-col" aria-label="Finder sidebar">
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab("skills");
                  }}
                  className={`flex shrink-0 items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs font-medium transition-colors ${
                    activeTab === "skills"
                      ? "bg-[#e8363c] text-white"
                      : "text-white/75 hover:bg-white/10"
                  }`}
                >
                  <Cpu className="size-4 shrink-0" />
                  <span>Skills ({SKILL_FOLDERS.length})</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab("experience")}
                  className={`flex shrink-0 items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs font-medium transition-colors ${
                    activeTab === "experience"
                      ? "bg-[#e8363c] text-white"
                      : "text-white/75 hover:bg-white/10"
                  }`}
                >
                  <Briefcase className="size-4 shrink-0" />
                  <span>Experience</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab("highlights")}
                  className={`flex shrink-0 items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs font-medium transition-colors ${
                    activeTab === "highlights"
                      ? "bg-[#e8363c] text-white"
                      : "text-white/75 hover:bg-white/10"
                  }`}
                >
                  <Award className="size-4 shrink-0" />
                  <span>Highlights</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab("about")}
                  className={`flex shrink-0 items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs font-medium transition-colors ${
                    activeTab === "about"
                      ? "bg-[#e8363c] text-white"
                      : "text-white/75 hover:bg-white/10"
                  }`}
                >
                  <User className="size-4 shrink-0" />
                  <span>About Anjan</span>
                </button>
              </nav>
            </aside>

            {/* Main Content Pane */}
            <div className="p-5 sm:p-7">
              {activeTab === "skills" && !openFolder && (
                <div>
                  <div className="mb-4 flex items-center justify-between text-xs text-white/50">
                    <span>9 Verified Skill Categories</span>
                    <span>Double-click folder to open</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-3">
                    {SKILL_FOLDERS.map((folder) => {
                      const isSelected = selectedFolderId === folder.id;
                      return (
                        <button
                          key={folder.id}
                          type="button"
                          onClick={() => setSelectedFolderId(folder.id)}
                          onDoubleClick={() => handleFolderDoubleClick(folder)}
                          className={`group flex flex-col items-start gap-2 rounded-xl border p-4 text-left transition-all ${
                            isSelected
                              ? "border-[#e8363c]/70 bg-white/10"
                              : "border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.06]"
                          }`}
                        >
                          <div className="flex w-full items-center justify-between">
                            <Folder
                              className={`size-8 ${
                                isSelected ? "text-[#e8363c]" : "text-[#60a5fa]"
                              }`}
                              fill="currentColor"
                              fillOpacity={0.22}
                            />
                            <span
                              onClick={(e) => {
                                e.stopPropagation();
                                handleFolderDoubleClick(folder);
                              }}
                              className="rounded-pill bg-white/10 px-2 py-0.5 text-[0.65rem] text-white/80 hover:bg-[#e8363c] hover:text-white"
                            >
                              Open
                            </span>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-white">{folder.name}</p>
                            <p className="mt-0.5 text-[0.7rem] text-white/50">
                              {folder.items.length} items · {folder.category}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {activeTab === "skills" && openFolder && (
                <div>
                  <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
                    <div>
                      <span className="text-meta text-[#e8363c]">{openFolder.category}</span>
                      <h3 className="mt-1 text-xl font-medium text-white">{openFolder.name}</h3>
                      <p className="mt-1 text-sm text-white/65">{openFolder.description}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setOpenFolder(null)}
                      className="inline-flex items-center gap-1.5 rounded-pill border border-white/20 px-3.5 py-1.5 text-xs font-medium text-white hover:border-[#e8363c] hover:text-[#e8363c]"
                    >
                      <ChevronLeft className="size-3.5" />
                      All Folders
                    </button>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    {openFolder.items.map((item) => (
                      <div
                        key={item.name}
                        className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-white/[0.04] p-3.5"
                      >
                        {item.icon ? (
                          <img
                            src={item.icon}
                            alt={item.name}
                            className="size-10 shrink-0 rounded-lg object-contain bg-white/5 p-1"
                          />
                        ) : (
                          <div className="grid size-10 shrink-0 place-items-center rounded-lg bg-[#e8363c]/20 text-xs font-mono font-semibold text-[#e8363c]">
                            {item.name.slice(0, 2).toUpperCase()}
                          </div>
                        )}
                        <div>
                          <p className="text-sm font-medium text-white">{item.name}</p>
                          <p className="text-xs text-white/60">{item.note}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "experience" && (
                <div className="space-y-4">
                  <p className="text-meta text-white/50">Verified Experience (02 Roles)</p>
                  {PROFILE.experience.map((exp) => (
                    <div
                      key={exp.role}
                      className="rounded-xl border border-white/10 bg-white/[0.04] p-5"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="text-base font-medium text-white">{exp.role}</h3>
                        <span className="text-meta text-[#e8363c]">{exp.period}</span>
                      </div>
                      <p className="mt-1 text-xs font-medium text-white/60">{exp.company}</p>
                      <p className="mt-3 text-sm leading-relaxed text-white/75">{exp.summary}</p>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === "highlights" && (
                <div className="space-y-4">
                  <p className="text-meta text-white/50">Verified Highlights &amp; Credentials</p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {PROFILE.highlights.map((item) => (
                      <div
                        key={item.title}
                        className="rounded-xl border border-white/10 bg-white/[0.04] p-4"
                      >
                        <h3 className="text-sm font-medium text-white">{item.title}</h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-white/65">
                          {item.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "about" && (
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                  <img
                    src={PROFILE.avatarUrl}
                    alt={PROFILE.name}
                    className="size-20 shrink-0 rounded-2xl border border-white/15 object-cover"
                  />
                  <div className="space-y-3">
                    <div>
                      <h3 className="text-lg font-medium text-white">{PROFILE.name}</h3>
                      <p className="text-xs text-[#e8363c]">{PROFILE.role}</p>
                    </div>
                    <p className="text-sm leading-relaxed text-white/75">{PROFILE.bio}</p>
                    <p className="text-xs text-white/55">
                      {PROFILE.education[0].degree} · {PROFILE.education[0].institution} ({PROFILE.education[0].note})
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
