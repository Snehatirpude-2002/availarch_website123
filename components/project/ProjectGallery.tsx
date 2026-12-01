"use client";

import { useState, useEffect } from "react";

// ================= PROJECT DATA =================

const projects = [
  // ================= RESIDENTIAL PROJECTS =================

  // KITCHEN
  {
    name: "Contemporary Kitchen",
    category: "Residential",
    type: "Kitchen",
    image: "/project_images/kit-1.jpg",
    year: "2026",
  },
  {
    name: "Contemporary Kitchen",
    category: "Residential",
    type: "Kitchen",
    image: "/project_images/kit-2.jpg",
    year: "2026",
  },
  {
    name: "Contemporary Kitchen",
    category: "Residential",
    type: "Kitchen",
    image: "/project_images/kit-3.jpg",
    year: "2026",
  },
  {
    name: "Contemporary Kitchen",
    category: "Residential",
    type: "Kitchen",
    image: "/project_images/kit-4.jpg",
    year: "2026",
  },

  // LIVING ROOM
  {
    name: "Elegant Living Space",
    category: "Residential",
    type: "Living Room",
    image: "/project_images/live-1.jpg",
    year: "2026",
  },
  {
    name: "Elegant Living Space",
    category: "Residential",
    type: "Living Room",
    image: "/project_images/live-2.jpg",
    year: "2026",
  },
  {
    name: "Elegant Living Space",
    category: "Residential",
    type: "Living Room",
    image: "/project_images/live-3.jpg",
    year: "2026",
  },
  {
    name: "Elegant Living Space",
    category: "Residential",
    type: "Living Room",
    image: "/project_images/live-4.jpg",
    year: "2026",
  },

  // MASTER BEDROOM
  {
    name: "Serene Master Bedroom",
    category: "Residential",
    type: "Master Bedroom",
    image: "/project_images/bed-1.jpg",
    year: "2026",
  },
  {
    name: "Serene Master Bedroom",
    category: "Residential",
    type: "Master Bedroom",
    image: "/project_images/bed-2.jpg",
    year: "2026",
  },
  {
    name: "Serene Master Bedroom",
    category: "Residential",
    type: "Master Bedroom",
    image: "/project_images/bed-3.jpg",
    year: "2026",
  },

  // CHILDREN'S BEDROOM
  {
    name: "Playful Kids Bedroom",
    category: "Residential",
    type: "Children's Bedroom",
    image: "/project_images/kids-1.jpg",
    year: "2026",
  },
  {
    name: "Playful Kids Bedroom",
    category: "Residential",
    type: "Children's Bedroom",
    image: "/project_images/kids-2.jpg",
    year: "2026",
  },
  {
    name: "Playful Kids Bedroom",
    category: "Residential",
    type: "Children's Bedroom",
    image: "/project_images/kids-3.jpg",
    year: "2026",
  },
  {
    name: "Playful Kids Bedroom",
    category: "Residential",
    type: "Children's Bedroom",
    image: "/project_images/kids-4.jpg",
    year: "2026",
  },

  // ENTRANCE
  {
    name: "Welcoming Entrance",
    category: "Residential",
    type: "Entrance",
    image: "/project_images/entrance-1.jpg",
    year: "2026",
  },
  {
    name: "Welcoming Entrance",
    category: "Residential",
    type: "Entrance",
    image: "/project_images/entrance-2.jpg",
    year: "2026",
  },

  // FOYER
  {
    name: "Refined Foyer",
    category: "Residential",
    type: "Foyer Area",
    image: "/project_images/foyer-1.jpg",
    year: "2026",
  },

  // TEMPLE
  {
    name: "Sacred Home Temple",
    category: "Residential",
    type: "Temple Area",
    image: "/project_images/temple.jpg",
    year: "2026",
  },

  // ================= COMMERCIAL PROJECTS =================

  // SALON
  {
    name: "Luxury Salon",
    category: "Commercial",
    type: "Salon",
    image: "/project_images/salon-1.jpg",
    year: "2026",
  },
  {
    name: "Luxury Salon",
    category: "Commercial",
    type: "Salon",
    image: "/project_images/salon-2.jpg",
    year: "2026",
  },
  {
    name: "Luxury Salon",
    category: "Commercial",
    type: "Salon",
    image: "/project_images/salon-3.jpg",
    year: "2026",
  },
];

// ================= FILTER OPTIONS =================

const categories = ["Residential", "Commercial"];

const subcategories: Record<string, string[]> = {
  Residential: [
    "All Spaces",
    "Kitchen",
    "Living Room",
    "Master Bedroom",
    "Children's Bedroom",
    "Entrance",
    "Foyer Area",
    "Temple Area",
  ],

  Commercial: [
    "All Spaces",
    "Office",
    "Salon",
    "Cafe",
    "Restaurant",
  ],
};

// ================= PROJECT GALLERY =================

export default function ProjectGallery() {
  const [category, setCategory] = useState("Residential");
  const [space, setSpace] = useState("All Spaces");
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  // FILTER PROJECTS
  const filteredProjects = projects.filter((project) => {
    const categoryMatch = project.category === category;

    const spaceMatch =
      space === "All Spaces" || project.type === space;

    return categoryMatch && spaceMatch;
  });

  // KEYBOARD CONTROLS FOR IMAGE PREVIEW
  useEffect(() => {
    if (selectedImage === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedImage(null);
      }

      if (event.key === "ArrowRight") {
        setSelectedImage((current) =>
          current === null
            ? null
            : (current + 1) % filteredProjects.length
        );
      }

      if (event.key === "ArrowLeft") {
        setSelectedImage((current) =>
          current === null
            ? null
            : (current - 1 + filteredProjects.length) %
              filteredProjects.length
        );
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedImage, filteredProjects.length]);

  // OPEN IMAGE
  const openImage = (index: number) => {
    setSelectedImage(index);
  };

  // CLOSE IMAGE
  const closeImage = () => {
    setSelectedImage(null);
  };

  // NEXT IMAGE
  const nextImage = () => {
    setSelectedImage((current) =>
      current === null
        ? null
        : (current + 1) % filteredProjects.length
    );
  };

  // PREVIOUS IMAGE
  const previousImage = () => {
    setSelectedImage((current) =>
      current === null
        ? null
        : (current - 1 + filteredProjects.length) %
          filteredProjects.length
    );
  };

  // SELECT CATEGORY AND SUBCATEGORY
  const selectSpace = (selectedCategory: string, selectedSpace: string) => {
    setCategory(selectedCategory);
    setSpace(selectedSpace);
    setOpenDropdown(null);
    setSelectedImage(null);
  };

  return (
    <section className="bg-[#F5F0E8] px-6 pb-24 md:px-12">
      <div className="mx-auto max-w-6xl">

        {/* ================= CATEGORY NAVIGATION ================= */}

        <div className="mb-10 flex items-center gap-8 border-b border-[#3D3533]/15 pb-6">

          {categories.map((item) => (
            <div
              key={item}
              className="group relative"
              onMouseEnter={() => setOpenDropdown(item)}
              onMouseLeave={() => setOpenDropdown(null)}
            >

              {/* CATEGORY BUTTON */}

              <button
                type="button"
                onClick={() => {
                  if (openDropdown === item) {
                    setOpenDropdown(null);
                  } else {
                    setCategory(item);
                    setSpace("All Spaces");
                    setSelectedImage(null);
                    setOpenDropdown(item);
                  }
                }}
                aria-expanded={openDropdown === item}
                className={`relative py-2 text-xs uppercase tracking-[0.15em] transition-colors duration-300 ${
                  category === item
                    ? "text-[#B36A5E]"
                    : "text-[#3D3533] hover:text-[#B36A5E]"
                }`}
              >
                {item}

                <span
                  className={`absolute bottom-0 left-0 h-[1px] bg-[#B36A5E] transition-all duration-300 ${
                    category === item ? "w-full" : "w-0"
                  }`}
                />
              </button>

              {/* HOVER DROPDOWN */}

              <div
                className={`absolute left-0 top-full z-50 min-w-[210px] bg-[#F5F0E8] py-2 shadow-lg transition-all duration-200 ${
                  openDropdown === item
                    ? "visible translate-y-0 opacity-100"
                    : "invisible translate-y-2 opacity-0"
                }`}
              >
                {subcategories[item].map((subItem) => (
                  <button
                    key={subItem}
                    type="button"
                    onClick={() => selectSpace(item, subItem)}
                    className={`block w-full px-5 py-3 text-left text-[11px] transition-colors duration-200 ${
                      category === item && space === subItem
                        ? "bg-[#EDE4D8] text-[#B36A5E]"
                        : "text-[#3D3533] hover:bg-[#EDE4D8] hover:text-[#B36A5E]"
                    }`}
                  >
                    {subItem}
                  </button>
                ))}
              </div>

            </div>
          ))}

        </div>

        {/* ================= PROJECT COUNT ================= */}

        <div className="mb-6 flex justify-between">
          <p className="text-[10px] uppercase tracking-[0.2em] text-[#3D3533]/50">
            {category} Projects
          </p>

          <p className="text-[10px] text-[#3D3533]/50">
            {filteredProjects.length} Projects
          </p>
        </div>

        {/* ================= PROJECT GRID ================= */}

        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 items-start gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">

            {filteredProjects.map((project, index) => (
              <div
                key={`${project.name}-${project.image}`}
                className="group min-w-0"
              >

                {/* PROJECT IMAGE */}

                <div className="w-full overflow-hidden bg-[#EDE4D8]">
                  <button
                    type="button"
                    onClick={() => openImage(index)}
                    aria-label={`Preview ${project.name}`}
                    className="block w-full cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B36A5E]"
                  >
                    <img
                      src={project.image}
                      alt={project.name}
                      loading="lazy"
                      className="block h-auto w-full transition-opacity duration-300 group-hover:opacity-90"
                    />
                  </button>
                </div>

                {/* PROJECT NAME AND YEAR */}

                <div className="mt-4 flex items-start justify-between gap-3">
                  <h3 className="font-heading text-xl text-[#3D3533] transition-colors duration-300 group-hover:text-[#B36A5E]">
                    {project.name}
                  </h3>

                  <span className="mt-1 text-[10px] text-[#3D3533]/50">
                    {project.year}
                  </span>
                </div>

              </div>
            ))}

          </div>
        ) : (
          /* EMPTY STATE */

          <div className="py-20 text-center">
            <h3 className="font-heading text-2xl text-[#3D3533]">
              More spaces coming soon
            </h3>

            <p className="mt-3 text-xs text-[#3D3533]/60">
              We are adding more projects to this collection.
            </p>
          </div>
        )}

      </div>

      {/* ================= FULL-SCREEN IMAGE PREVIEW ================= */}

      {selectedImage !== null && filteredProjects[selectedImage] && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 md:p-10"
          onClick={closeImage}
          role="dialog"
          aria-modal="true"
          aria-label="Project image preview"
        >

          {/* CLOSE BUTTON */}

          <button
            type="button"
            onClick={closeImage}
            aria-label="Close preview"
            className="absolute right-5 top-4 z-[110] flex h-11 w-11 items-center justify-center text-4xl font-light text-white transition-colors hover:text-[#C89F9C]"
          >
            &times;
          </button>

          {/* PREVIOUS BUTTON */}

          {filteredProjects.length > 1 && (
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                previousImage();
              }}
              aria-label="Previous image"
              className="absolute left-2 top-1/2 z-[110] flex h-12 w-12 -translate-y-1/2 items-center justify-center text-3xl text-white transition-colors hover:text-[#C89F9C] md:left-8"
            >
              &#10094;
            </button>
          )}

          {/* PREVIEW IMAGE */}

          <div
            className="flex h-full w-full flex-col items-center justify-center gap-4"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={filteredProjects[selectedImage].image}
              alt={filteredProjects[selectedImage].name}
              className="max-h-[85vh] max-w-[90vw] object-contain"
            />

            {/* IMAGE INFORMATION */}

            <div className="text-center">
              <h3 className="font-heading text-xl text-white">
                {filteredProjects[selectedImage].name}
              </h3>

              <p className="mt-1 text-xs text-white/60">
                {filteredProjects[selectedImage].year}
              </p>

              <p className="mt-2 text-[10px] uppercase tracking-[0.2em] text-white/50">
                {selectedImage + 1} / {filteredProjects.length}
              </p>
            </div>
          </div>

          {/* NEXT BUTTON */}

          {filteredProjects.length > 1 && (
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                nextImage();
              }}
              aria-label="Next image"
              className="absolute right-2 top-1/2 z-[110] flex h-12 w-12 -translate-y-1/2 items-center justify-center text-3xl text-white transition-colors hover:text-[#C89F9C] md:right-8"
            >
              &#10095;
            </button>
          )}

        </div>
      )}

    </section>
  );
}