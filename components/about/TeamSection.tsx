import Image from "next/image";
import Founder from "@/public/images/founder-gmax.png";

export default function TeamSection() {
  return (
    <section className="bg-white px-8 py-32 text-on-surface-variant">
      <div className="mx-auto max-w-7xl">
        <div className="mb-20 max-w-2xl">
          <h2 className="mb-6 text-4xl font-bold">Founder-led. Deliberately.</h2>

          <p className="text-xl text-on-surface-variant">
            Gmax is run by its founder, supported by vetted specialist
            delivery partners where a project stage needs deep expertise. No
            invented team page, no stock-photo colleagues — the person you
            talk to is the person accountable for your project, at every
            stage.
          </p>
        </div>

        <div className="max-w-xs">
          <div className="group">
            <div className="relative mb-6 aspect-[4/5] overflow-hidden bg-surface-container">
              <Image
                src={Founder}
                alt="founder"
                className="h-full w-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0"
              />
            </div>

            <h3 className="text-xl font-bold">Lamfih B.</h3>
            <p className="mb-2 font-medium text-primary">
              Founder, Strategic Lead
            </p>
            <p className="text-sm text-on-surface-variant">
              Focused on bridging the gap between technical complexity and
              market relevance.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
