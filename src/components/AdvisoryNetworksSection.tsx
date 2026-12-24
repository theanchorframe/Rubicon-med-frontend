const advisoryNetworks = [
  "Dialectica",
  "Tegus (AlphaSense)",
  "Begun",
  "10EQS",
  "Additional panels",
];

const AdvisoryNetworksSection = () => {
  return (
    <section
      aria-label="Advisory and market intelligence"
      className="border-y border-border/60 py-12 md:py-14"
    >
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-primary text-3xl md:text-4xl lg:text-[2.75rem] xl:text-5xl font-bold text-center mb-4 px-2 max-w-6xl mx-auto leading-tight pb-2">
          Advisory &amp; Market Intelligence
        </h2>
        <p className="text-navy text-lg md:text-xl lg:text-2xl font-semibold leading-relaxed max-w-5xl mx-auto">
          Vetted specialist across institutional research networks – supporting diligence across cardiovascular, peripheral vascular, and MedTech therapies.
        </p>

        <div className="flex flex-col sm:flex-row sm:flex-wrap items-center justify-center gap-y-3 sm:gap-x-5 mt-7 md:mt-8">
          {advisoryNetworks.map((network, index) => (
            <div key={network} className="contents">
              {index > 0 && (
                <span
                  aria-hidden="true"
                  className="hidden sm:block h-4 w-px bg-slate-400/50"
                />
              )}
              <span className="text-slate-600 text-sm md:text-base font-medium whitespace-nowrap">
                {network}
              </span>
            </div>
          ))}
        </div>

        <p className="text-muted-foreground text-xs md:text-sm leading-relaxed max-w-3xl mx-auto mt-6">
          Listed platforms reflect advisory panel membership; specific client engagements remain confidential.
        </p>
      </div>
    </section>
  );
};

export default AdvisoryNetworksSection;
