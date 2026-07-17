const HonestySection = () => {
  return (
    <section className="bg-white py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-black text-on-background mb-10">
          No wall of logos. Here's why.
        </h2>

        <div className="space-y-6 text-lg text-on-surface-variant leading-relaxed">
          <p>
            We're a founding-stage agency, and we won't pretend otherwise. We
            don't have a wall of client logos yet — what we have is a set of
            terms no established agency will match: you don't pay our fee
            until you're satisfied with the work, stage by stage, in writing.
          </p>
          <p>
            Established agencies show you their past. We show you our terms —
            because terms are the only proof that can't be faked. When our
            first client results exist, you'll see them here, with real
            names attached and full permission given. Until then, we'd
            rather show you nothing than show you fiction. You've seen
            enough fiction from this industry.
          </p>
          <p>
            So we built our proof instead. OCHRE is a complete demonstration
            brand — a concept e-commerce build showing exactly the standard
            we work to, from the editorial design to the conversion
            decisions. Every pixel of it is ours, and every pixel of it is
            labelled as the concept it is. See it at{" "}
            <a
              href="https://ochre-tawny.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary font-semibold hover:underline"
            >
              ochre-tawny.vercel.app
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
};

export default HonestySection;
