import React from "react";

const missions = [
  {
    week: "Weeks 1 & 2 · Grades 7 and 8",
    title: "STEM Discovery",
    desc: "Micro:bit coding and Battle Bots, biomimicry, the engineering design process, water testing, wind turbines, DNA extraction, and food science.",
  },
  {
    week: "Week 3 · Grade 9",
    title: "Galilean Odyssey",
    desc: "A space mission to Jupiter's moons: Tinkercad mission patches, CubeSats, an AI rock classifier, spectroscopy, binary radio messages, and a robotic sample arm.",
  },
];

const photos = [
  { src: "/assets/stem-rover-top.webp", alt: "Micro:bit rover with a servo arm, seen from above" },
  { src: "/assets/stem-rover-arm.webp", alt: "Micro:bit rover with a distance sensor and arm extended" },
  { src: "/assets/stem-flyer-front.webp", alt: "Cardboard winged robot with a distance sensor and lights" },
  { src: "/assets/stem-flyer-side.webp", alt: "Cardboard winged robot with its wings raised" },
];

const tools = [
  "Micro:bit",
  "Hummingbird Robotics",
  "MakeCode",
  "Tinkercad",
  "Teachable Machine",
  "Engineering Design Process",
];

const Stem: React.FC = () => {
  return (
    <section id="stem" className="py-24 lg:py-32 border-b border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-4">
          <div>
            <p className="section-label mb-3">STEM & Robotics</p>
            <h2 className="text-3xl md:text-4xl font-bold text-accent tracking-tight">
              The STEM Lab
            </h2>
          </div>
          <p className="text-sm text-muted max-w-sm leading-relaxed md:text-right">
            Away from the keyboard, I teach young people to build, code, and
            test real machines.
          </p>
        </div>

        <p className="text-sm font-semibold text-accent mb-6">
          NRCF STEM Camp 2026
          <span className="text-muted font-normal"> · 9–27 November · NRCF Elimu Hub, Nairobi</span>
        </p>

        <div className="grid md:grid-cols-2 gap-px bg-border border border-border mb-10">
          {missions.map((m) => (
            <div key={m.title} className="bg-primary p-8">
              <p className="section-label mb-3">{m.week}</p>
              <h3 className="text-base font-bold text-accent mb-2">{m.title}</h3>
              <p className="text-sm text-muted leading-relaxed">{m.desc}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 mb-10">
          {photos.map((photo) => (
            <div key={photo.src} className="aspect-[3/4] overflow-hidden rounded-lg border border-border">
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {tools.map((tool) => (
            <span key={tool} className="tech-tag">
              {tool}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stem;
