const HonestySection = () => {
  return (
    <section className="bg-white py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-black text-on-background mb-10">
          Clear about what we can prove.
        </h2>

        <div className="space-y-6 text-lg text-on-surface-variant leading-relaxed">
          <p>
            We won&apos;t imply results or client experience we can&apos;t
            substantiate. The Conversion Fix Sprint is built around reviewing
            your store, agreeing the work that makes sense, and documenting the
            scope before implementation begins.
          </p>
          <p>
            Any future case studies or performance figures will be shared with
            permission and enough context to understand what changed. We
            won&apos;t present a concept project as client work or treat
            correlation as proof of a guaranteed outcome.
          </p>
          <p>
            OCHRE is a demonstration brand: a concept e-commerce build showing
            our approach to design and conversion decisions. It is not a client
            case study. See it at{" "}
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
