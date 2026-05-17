import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Droplet, Flame, FlaskConical, Pill, Utensils, Zap, Factory, Wrench, X } from "lucide-react";
import * as DialogPrimitive from "@radix-ui/react-dialog";

export const Route = createFileRoute("/_site/industries")({
  component: IndustriesPage,
  head: () => ({
    meta: [
      { title: "Industries Served | Control Engineering" },
      { name: "description", content: "Industrial valves trusted across oil & gas, petrochemical, power, water, food, pharma, mining, and pulp & paper sectors." },
    ],
  }),
});

interface Industry {
  icon: typeof Flame;
  name: string;
  desc: string;
  image?: string;
  usage?: string;
  valves?: string[];
  applications?: string[];
}

const industries: Industry[] = [
  {
    icon: Flame,
    name: "Oil & Gas",
    desc: "API-certified valves for upstream, midstream and downstream applications.",
    image: "/industries/oil-gas.png",
    usage: "Used for upstream, midstream, refinery, and pipeline operations.",
    valves: ["Butterfly Valve", "Ball Valve", "Gate Valve", "Globe Valve", "Check Valve", "Plug Valve", "Pressure Reducing Valve", "Safety Relief Valve"],
    applications: ["Crude oil pipelines", "Gas distribution", "Refinery process control", "High-pressure isolation systems"],
  },
  {
    icon: FlaskConical,
    name: "Petrochemical",
    desc: "Corrosion-resistant designs for aggressive media and high temperatures.",
    image: "/industries/petrochemical.png",
    usage: "For corrosive chemicals, solvents, and high-temperature media.",
    valves: ["Stainless Steel Ball Valve", "PTFE Lined Butterfly Valve", "Globe Valve", "Plug Valve", "Pneumatic Control Valve", "Needle Valve"],
    applications: ["Chemical transfer", "Acid handling", "Reactor systems", "Process automation"],
  },
  {
    icon: Zap,
    name: "Power Generation",
    desc: "Steam, condensate and feedwater valves for thermal and nuclear plants.",
    image: "/industries/power-generation.png",
    usage: "Used in steam, condensate, and boiler systems.",
    valves: ["Gate Valve", "Globe Valve", "Check Valve", "Safety Valve", "Pressure Reducing Valve", "Steam Control Valve"],
    applications: ["Boiler feedwater", "Steam lines", "Turbine protection", "Cooling systems"],
  },
  {
    icon: Droplet,
    name: "Water Treatment",
    desc: "Large-bore butterfly and gate valves for municipal and industrial water.",
    image: "/industries/water-treatment.png",
    usage: "For municipal, industrial, and wastewater systems.",
    valves: ["Butterfly Valve", "Sluice/Gate Valve", "Non Return Valve", "Air Release Valve", "Ball Valve"],
    applications: ["Water distribution", "Filtration plants", "Sewage systems", "Pumping stations"],
  },
  {
    icon: Pill,
    name: "Pharmaceutical",
    desc: "Sanitary, FDA-compliant valves for sterile process lines.",
    image: "/industries/pharmaceutical.png",
    usage: "Requires hygienic and sterile flow control.",
    valves: ["SS Butterfly Valve", "SS Ball Valve", "Diaphragm Valve", "Sanitary Valves", "Pneumatic Valves"],
    applications: ["Clean fluid transfer", "Sterile processing", "CIP/SIP systems", "Dosing lines"],
  },
  {
    icon: Utensils,
    name: "Food Processing",
    desc: "Hygienic stainless valves with CIP/SIP capability.",
    image: "/industries/food-processing.png",
    usage: "For hygienic food-grade operations.",
    valves: ["Stainless Steel Butterfly Valve", "Ball Valve", "Diaphragm Valve", "Pneumatic Control Valve"],
    applications: ["Dairy processing", "Beverage plants", "Syrup and liquid transfer", "Food-grade pipelines"],
  },
  {
    icon: Factory,
    name: "Pulp & Paper",
    desc: "Knife gate and slurry valves engineered for abrasive flows.",
    image: "/industries/pulp-paper.png",
    usage: "Used in slurry, chemical bleaching, and water circulation.",
    valves: ["Knife Gate Valve", "Butterfly Valve", "Ball Valve", "Globe Valve"],
    applications: ["Pulp slurry handling", "Chemical processing", "Water circulation", "Steam systems"],
  },
  {
    icon: Wrench,
    name: "Mining",
    desc: "Heavy-duty valves built to handle slurry, tailings and high pressure.",
    image: "/industries/mining.png",
    usage: "For abrasive and heavy-duty industrial conditions.",
    valves: ["Knife Gate Valve", "High-Performance Butterfly Valve", "Ball Valve", "Slurry Valve", "Check Valve"],
    applications: ["Slurry transport", "Mineral processing", "Dust suppression systems", "Water handling"],
  },
];

function IndustriesPage() {
  const [selected, setSelected] = useState<Industry | null>(null);

  // Preload all industry images for instant modal display
  useEffect(() => {
    industries.forEach((i) => {
      if (i.image) {
        const img = new Image();
        img.src = i.image;
      }
    });
  }, []);

  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mb-14">
          <p className="text-accent text-sm uppercase tracking-widest mb-3">Industries</p>
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Critical flow, every sector</h1>
          <p className="text-lg text-muted-foreground">From extraction to refining to distribution — we engineer for the entire industrial value chain.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((i) => (
            <button
              key={i.name}
              onClick={() => setSelected(i)}
              className="text-left rounded-2xl bg-gradient-card border border-border hover:border-accent/40 hover:-translate-y-1 transition-all overflow-hidden flex flex-col"
            >
              {i.image ? (
                <img
                  src={i.image}
                  alt={`${i.name} industry application`}
                  loading="eager"
                  decoding="async"
                  className="w-full h-48 object-cover"
                />
              ) : (
                <div className="w-full h-48 bg-accent/10 flex items-center justify-center">
                  <i.icon className="w-16 h-16 text-accent" />
                </div>
              )}
              <div className="p-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                    <i.icon className="w-5 h-5 text-accent" />
                  </div>
                  <h2 className="text-xl font-bold">{i.name}</h2>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">{i.desc}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      <DialogPrimitive.Root open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogPrimitive.Portal>
          {/* Lighter overlay */}
          <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-background/40 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
          <DialogPrimitive.Content className="fixed left-[50%] top-[50%] z-50 w-[calc(100%-1.5rem)] max-w-2xl translate-x-[-50%] translate-y-[-50%] bg-background border shadow-lg rounded-lg overflow-hidden data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 flex flex-col max-h-[85vh]">
            <DialogPrimitive.Title className="sr-only">{selected?.name ?? "Industry"}</DialogPrimitive.Title>
            {selected && (
              <div className="p-6 md:p-8 overflow-y-auto pr-14">
                <h2 className="text-2xl md:text-3xl font-bold mb-3">{selected.name}</h2>
                {selected.usage && (
                  <p className="text-muted-foreground mb-6 leading-relaxed text-base md:text-lg">{selected.usage}</p>
                )}

                {selected.valves && (
                  <div className="mb-6">
                    <table className="w-full border border-border rounded-lg overflow-hidden">
                      <thead className="bg-accent/10">
                        <tr>
                          <th className="text-left px-4 py-3 text-base md:text-lg font-semibold text-accent">Valves Used</th>
                        </tr>
                      </thead>
                      <tbody>
                        {selected.valves.map((v) => (
                          <tr key={v} className="border-t border-border">
                            <td className="px-4 py-3 text-base">{v}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {selected.applications && (
                  <table className="w-full border border-border rounded-lg overflow-hidden">
                    <thead className="bg-accent/10">
                      <tr>
                        <th className="text-left px-4 py-3 text-base md:text-lg font-semibold text-accent">Applications</th>
                      </tr>
                    </thead>
                    <tbody>
                      {selected.applications.map((a) => (
                        <tr key={a} className="border-t border-border">
                          <td className="px-4 py-3 text-base">{a}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            )}
            <DialogPrimitive.Close className="absolute right-3 top-3 rounded-full bg-accent text-accent-foreground p-2 shadow-md hover:bg-accent/90 transition-colors z-10">
              <X className="h-5 w-5" />
              <span className="sr-only">Close</span>
            </DialogPrimitive.Close>
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>
    </div>
  );
}
