"use client";

import Image from "next/image";
import Link from "next/link";
import Reveal from "../Reveal";

const services = [
  {
    number: "01.",
    id: "service-1",
    title: "Residential Interior Design",
    description:
      "A home is more than four walls; it is a reflection of the way you live. We shape personal spaces around your routines, aspirations and individual sense of style.",
    items: [
      "Spaces shaped around your lifestyle",
      "Thoughtful furniture arrangements",
      "Colours, textures and material stories",
    ],
    image: "/images/s11.jpg",
    imageAlt: "Residential interior design",
  },

  {
    number: "02.",
    id: "service-2",
    title: "Commercial Interior Design",
    description:
      "Spaces have the power to influence how people think, feel and connect with a brand. We turn commercial ideas into purposeful environments with character.",
    items: [
      "Spaces that express brand identity",
      "Engaging customer experiences",
      "Smart layouts and circulation",
    ],
    image: "/images/s12.jpg",
    imageAlt: "Commercial interior design",
  },

  {
    number: "03.",
    id: "service-3",
    title: "3D Visualisation & Space Planning",
    description:
      "Imagine the possibilities before taking the first step. We bring concepts to life through immersive visuals that help you see your future space in detail.",
    items: [
      "Immersive 3D experiences",
      "Creative spatial exploration",
      "Realistic materials and lighting",
    ],
    image: "/images/s13.jpg",
    imageAlt: "3D interior visualisation",
  },

  {
    number: "04.",
    id: "service-4",
    title: "Custom Furniture & Modular Solutions",
    description:
      "Designed for your space. Made around your needs. We create furniture solutions that balance individuality, intelligent storage and everyday convenience.",
    items: [
      "Furniture designed to measure",
      "Personalised modular solutions",
      "Details that make a difference",
    ],
    image: "/images/s14.jpg",
    imageAlt: "Custom furniture design",
  },

  {
    number: "05.",
    id: "service-5",
    title: "Interior Execution & Project Management",
    description:
      "Ideas become spaces through precision, coordination and craftsmanship. We turn design intent into completed environments, with care given to every stage.",
    items: [
      "From drawings to on-site reality",
      "Coordinated materials and workmanship",
      "Finishing touches that complete the vision",
    ],
    image: "/images/s15.jpg",
    imageAlt: "Interior execution project",
  },
];

export default function ServiceDetails() {
  return (
    <section className="bg-[#F5F0E8]">

      {services.map((service, index) => (
        <div
          key={service.id}
          id={service.id}
          className={`scroll-mt-20 px-6 py-16 md:px-12 md:py-24 ${
            index % 2 === 1
              ? "bg-[#EDE4D8]"
              : "bg-[#F5F0E8]"
          }`}
        >

          <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2 md:gap-16">

            {/* IMAGE */}
            <Reveal
              delay={0.1}
              className={index % 2 === 1 ? "md:order-2" : ""}
            >
              <div className="relative h-[300px] w-full overflow-hidden md:h-[420px]">

                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />

              </div>
            </Reveal>

            {/* SERVICE INFORMATION */}
            <Reveal
              delay={0.2}
              className={index % 2 === 1 ? "md:order-1" : ""}
            >
              <div className="max-w-xl">

                {/* SERVICE NUMBER */}
                <span className="font-heading text-4xl text-[#87483E] md:text-5xl">
                  {service.number}
                </span>

                {/* SERVICE TITLE */}
                <h2 className="mt-2 font-heading text-3xl leading-tight text-ink md:text-4xl">
                  {service.title}
                </h2>

                {/* DESCRIPTION */}
                <p className="mt-5 text-sm leading-7 text-ink/70 md:text-base">
                  {service.description}
                </p>

                {/* INCLUDED SERVICES */}
                <div className="mt-7 border-t border-ink/10">

                  {service.items.map((item) => (
                    <p
                      key={item}
                      className="border-b border-ink/10 py-3 text-sm text-ink/70"
                    >
                      {item}
                    </p>
                  ))}

                </div>

                {/* ENQUIRY BUTTON */}
                <Link
                  href={`/contact?service=${encodeURIComponent(service.title)}`}
                  className="mt-8 inline-flex border border-ink/50 px-6 py-3 text-[10px] uppercase tracking-[0.15em] text-ink transition-all duration-300 hover:bg-ink hover:text-white"
                >
                  Enquire About This Service
                </Link>

              </div>
            </Reveal>

          </div>

        </div>
      ))}

    </section>
  );
}