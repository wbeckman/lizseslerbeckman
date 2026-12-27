const assets = `${import.meta.env.BASE_URL}resonance/`;

const ResonanceSection = () => (
  <section className="mt-10 grid gap-6 text-left md:grid-cols-2 md:gap-x-8">
    <div className="space-y-2 md:col-start-2 md:self-end">
      <h1 className="font-[Gloock] text-3xl font-semibold">Resonance Trio</h1>
      <p className="font-[Instrument_Sans] leading-relaxed">
        Resonance is a dynamic jazz trio in the Erie area featuring Liz with
        bassist David Blaetz and drummer Matt Ferguson.
      </p>
    </div>

    <img
      src={`${assets}IMG_2432.jpeg`}
      alt="The three members of Resonance Trio standing beside a grand piano"
      width="2183"
      height="1548"
      className="h-auto w-full md:col-start-1 md:row-span-2 md:row-start-1 md:self-center"
    />

    <div className="min-w-0 space-y-6 font-[Instrument_Sans] md:col-start-2 md:row-start-2 md:self-start">
      <div className="space-y-2">
        <h2
          id="resonance-demo-heading"
          className="font-[Gloock] text-xl font-semibold"
        >
          Listen to the demo
        </h2>
        <p className="text-sm text-gray-600">Six songs in one recording.</p>
        <audio
          className="block w-full"
          controls
          preload="metadata"
          aria-labelledby="resonance-demo-heading"
        >
          <source src={`${assets}Resonance_Demo_Rev1.m4a`} type="audio/mp4" />
          <a href={`${assets}Resonance_Demo_Rev1.m4a`}>
            Open the Resonance Trio demo
          </a>
        </audio>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <img
          src={`${assets}resonance.jpeg`}
          alt="Resonance Trio logo with illustrations of a bass, piano, and drums"
          width="1500"
          height="1500"
          className="h-auto w-28 shrink-0"
        />
        <p className="min-w-0 leading-relaxed">
          For booking inquiries, contact Liz at
          <a
            className="block break-words text-blue-500"
            href="mailto:lizseslerbeckman@gmail.com"
          >
            lizseslerbeckman@gmail.com
          </a>
        </p>
      </div>
    </div>
  </section>
);

export default ResonanceSection;
