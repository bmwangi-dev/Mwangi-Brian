// components/Work.tsx
import React, { useState } from "react";

const filters = ["All", "Products", "Websites"];

const projects = [
  {
    id: 8,
    kind: "Products",
    category: "Developer Tool",
    title: "Peel",
    description:
      "A private file toolkit that compresses, converts, and edits images and PDFs entirely in the browser — nothing is ever uploaded.",
    tech: ["JavaScript", "Vite", "pdf-lib", "Cloudflare"],
    link: "https://peelfiles.pages.dev/",
    image: "/assets/peel.webp",
  },
  {
    id: 9,
    kind: "Websites",
    category: "Landscaping & Gardening",
    title: "Do-Good Landscaping",
    description:
      "A website for a Nairobi landscaping business, with a guided free-quote request and one-tap WhatsApp contact.",
    tech: ["Website", "Quote Requests", "WhatsApp"],
    link: "https://do-goodlandscaping.com/",
    image: "/assets/dogood.webp",
  },
  {
    id: 10,
    kind: "Websites",
    category: "Heavy Equipment Hire",
    title: "Javedi Transport Solutions",
    description:
      "A website for a heavy-equipment hire and transport company in Kajiado, showcasing the fleet and taking quote requests.",
    tech: ["Website", "Fleet Showcase", "Quote Requests"],
    link: "https://javeditransportsolutions.com/",
    image: "/assets/javedi.webp",
  },
  {
    id: 1,
    kind: "Products",
    category: "Blockchain Infrastructure",
    title: "Catalyst Explorer",
    description:
      "Engineered a transaction confirmation module enabling real-time blockchain verification, deepening platform transparency for Cardano's funding ecosystem.",
    tech: ["Laravel", "React", "PostgreSQL"],
    link: "https://www.catalystexplorer.com/en",
    image: "/assets/catalystexplorer.webp",
  },
  {
    id: 2,
    kind: "Products",
    category: "Governance",
    title: "1694.io",
    description:
      "Architected data pipelines to transform unstructured Cardano blockchain data into intuitive dashboards tracking on-chain governance proposals.",
    tech: ["PHP", "Laravel", "PostgreSQL", "React"],
    link: "https://www.1694.io/en",
    image: "/assets/1694.io.webp",
  },
  {
    id: 3,
    kind: "Websites",
    category: "Community Platform",
    title: "Blockchain Centre NBO",
    description:
      "Built and maintained the digital infrastructure for Nairobi's leading blockchain community hub, implementing a hybrid WordPress + React architecture.",
    tech: ["WordPress", "React"],
    link: "https://www.blockchaincentrenbo.com/",
    image: "/assets/blockchaincentre.webp",
  },
  {
    id: 4,
    kind: "Websites",
    category: "Social Connection",
    title: "2connect Initiative",
    description:
      "Designed and developed a volunteer-matching platform connecting individuals with community opportunities — skills-first, community-driven.",
    tech: ["React", "TypeScript"],
    link: "https://github.com/bmwangi-dev/2connect/",
    image: "/assets/2connect.webp",
  },
  {
    id: 5,
    kind: "Websites",
    category: "Tourism & Travel",
    title: "Bliss Edge Tours & Safaris",
    description:
      "Delivered a modern, performant website for a leading Kenyan tour operator — responsive, fast, and conversion-optimised.",
    tech: ["HTML/CSS", "JavaScript"],
    link: "https://bliss-edge-tours-safaris.netlify.app/",
    image: "/assets/blisstours.webp",
  },
  {
    id: 6,
    kind: "Websites",
    category: "Education & Mentorship",
    title: "Sigma Africa Accelerate",
    description:
      "Served as CTO, bootstrapping the platform from zero — managing architecture, deployment, and technical strategy for an African data innovation accelerator.",
    tech: ["Laravel", "React", "PostgreSQL", "Vercel"],
    link: "https://www-sigmaafrica-io.vercel.app/",
    image: "/assets/sigmaafrica.webp",
  },
];

const Work: React.FC = () => {
  const [filter, setFilter] = useState("All");

  return (
    <section id="work" className="py-24 lg:py-32 border-b border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-4">
          <div>
            <p className="section-label mb-3">Selected Work</p>
            <h2 className="text-3xl md:text-4xl font-bold text-accent tracking-tight">
              Projects I've Shipped
            </h2>
          </div>
          <p className="text-sm text-muted max-w-sm leading-relaxed md:text-right">
            Products and platforms I've helped build, and websites for
            businesses and communities.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={`text-xs font-semibold px-4 py-2 rounded-lg border transition-colors ${filter === f ? "border-primary-orange text-primary-orange" : "border-border text-muted hover:text-accent"}`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Project grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {projects
            .filter((p) => filter === "All" || p.kind === filter)
            .map((project) => (
            <div
              key={project.id}
              className="project-card bg-primary border border-border rounded-lg overflow-hidden group flex flex-col"
            >
              {/* Thumbnail */}
              <div className="aspect-video overflow-hidden bg-surface">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-1">
                <p className="section-label mb-2">{project.category}</p>
                <h3 className="text-base font-bold text-accent mb-2">
                  {project.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed mb-5 flex-1">
                  {project.description}
                </p>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.tech.map((t) => (
                    <span key={t} className="tech-tag">
                      {t}
                    </span>
                  ))}
                </div>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted hover:text-primary-orange transition-colors duration-200 group/link"
                >
                  View Live
                  <svg
                    className="w-3.5 h-3.5 transform group-hover/link:translate-x-0.5 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;
