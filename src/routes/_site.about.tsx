import { createFileRoute } from "@tanstack/react-router";
import { Award, Globe2, Target, Users } from "lucide-react";

export const Route = createFileRoute("/_site/about")({
  component: AboutPage,
  head: () => ({
    meta: [
      { title: "About — Control Engineering Industrial Valves" },
      { name: "description", content: "25+ years of engineering excellence in industrial valve manufacturing. Trusted by global manufacturers across 40+ countries." },
    ],
  }),
});

function AboutPage() {
  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mb-16">
          <p className="text-accent text-sm uppercase tracking-widest mb-3">About Control Engineering</p>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Engineering reliability in flow control</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Control Engineering is a manufacturer of precision industrial valves — butterfly valves, ball valves, control valves, knife gate valves, Y-type strainers and pneumatic actuated valves. We serve process industries with custom-engineered flow control solutions backed by rigorous quality and lifetime support.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-20">
          <div>
            <h2 className="text-3xl font-bold mb-4">Our mission</h2>
            <p className="text-muted-foreground leading-relaxed">
              To deliver flow control solutions that combine metallurgical excellence, intelligent design, and uncompromising quality — empowering our customers to operate safer, longer, and more efficiently.
            </p>
          </div>
          <div>
            <h2 className="text-3xl font-bold mb-4">Our vision</h2>
            <p className="text-muted-foreground leading-relaxed">
              To be the most trusted industrial valve manufacturer worldwide, recognized for engineering precision, lifecycle support, and partnership with our clients.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Award, t: "Trusted Manufacturer", d: "Quality-focused production" },
            { icon: Globe2, t: "Pan-India Reach", d: "Customers across India" },
            { icon: Users, t: "Custom Engineering", d: "Built-to-spec valves" },
            { icon: Target, t: "Top Rated", d: "5/5 customer satisfaction" },
          ].map((s) => (
            <div key={s.t} className="p-8 rounded-2xl bg-gradient-card border border-border">
              <s.icon className="w-10 h-10 text-accent mb-4" />
              <h3 className="font-bold mb-1">{s.t}</h3>
              <p className="text-sm text-muted-foreground">{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
