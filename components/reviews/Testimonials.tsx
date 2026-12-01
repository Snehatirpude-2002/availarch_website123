const testimonials = [
  {
    name: "Meera R.",
    project: "Living Room",
    rating: 5,
    review:
      "Absolutely loved our living room. The detailing, material selection and overall design were beautiful.",
  },
  {
    name: "Amit S.",
    project: "Kitchen",
    rating: 5,
    review:
      "Clear communication and seamless execution. The team understood exactly what we wanted.",
  },
  {
    name: "Alisha M.",
    project: "Office",
    rating: 5,
    review:
      "Creative ideas and a very patient team. The final result was exactly what we envisioned.",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-[#F5F0E8] px-6 py-12 md:px-12">

      <div className="mx-auto max-w-5xl">

        <h2 className="font-heading text-2xl text-[#3D3533] md:text-3xl">
          What our clients say
        </h2>

        <p className="mt-2 text-xs text-[#3D3533]/60">
          Experiences that reflect our work.
        </p>

        <div className="mt-6 grid gap-4 md:grid-cols-3">

          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="rounded-md border border-[#E5DCD1] bg-white p-5 transition-transform duration-300 hover:-translate-y-1"
            >

              <div className="text-sm tracking-wider text-[#C58A24]">
                {"★".repeat(testimonial.rating)}
              </div>

              <p className="mt-3 text-sm leading-7 text-[#3D3533]/80">
                {testimonial.review}
              </p>

              <div className="mt-5 border-t border-[#3D3533]/10 pt-4">

                <h3 className="text-sm font-medium text-[#3D3533]">
                  {testimonial.name}
                </h3>

                <p className="mt-0.5 text-xs text-[#3D3533]/60">
                  {testimonial.project}
                </p>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}