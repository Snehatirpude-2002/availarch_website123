const ratings = [
  { stars: 5, percentage: 88 },
  { stars: 4, percentage: 8 },
  { stars: 3, percentage: 3 },
  { stars: 2, percentage: 1 },
  { stars: 1, percentage: 0 },
];

export default function RatingSummary() {
  return (
    <section className="bg-[#211A16] px-6 py-10 text-[#F5F0E8] md:px-12">
      <div className="mx-auto flex max-w-3xl flex-col items-center justify-center gap-8 md:flex-row md:gap-16">

        {/* OVERALL RATING */}
        <div className="text-center">
          <h2 className="font-heading text-5xl">
            4.9
          </h2>

          <div className="mt-2 text-sm tracking-widest text-[#C58A24]">
            ★★★★★
          </div>

          <p className="mt-2 text-xs text-white/70">
            Average customer rating
          </p>
        </div>

        {/* RATING DISTRIBUTION */}
        <div className="w-full max-w-xs space-y-2.5">

          {ratings.map((rating) => (
            <div
              key={rating.stars}
              className="flex items-center gap-3"
            >
              <span className="w-3 text-xs text-white/70">
                {rating.stars}
              </span>

              <div className="h-[5px] flex-1 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-[#C58A24]"
                  style={{ width: `${rating.percentage}%` }}
                />
              </div>

              <span className="w-9 text-right text-xs text-white/60">
                {rating.percentage}%
              </span>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}