"use client";

import { useState } from "react";

const featuredVideos = [
  {
    src: "/videos/featured-project.mp4",
    title: "A home with a story",
    
    description:
      "A thoughtful balance of timeless aesthetics, refined materials and everyday comfort—designed to make every space feel distinctly yours.",
    location: "Pune, Maharashtra",
    area: "Rahatani, Pimpri-Chinchwad",
    year: "2026",
  },
  {
    src: "/videos/featured-project2.mp4",
    title: "Spaces designed to inspire",
   
    description:
      "From quiet moments to everyday rituals, each corner is designed with purpose—bringing together warmth, comfort and timeless character.",
    location: "Pune, Maharashtra",
    area: "Wakad, Pimpri-Chinchwad",
    year: "2026",
  },
];

export default function FeaturedProject() {
  const [activeVideo, setActiveVideo] = useState(0);

  const currentVideo = featuredVideos[activeVideo];

  const nextVideo = () => {
    setActiveVideo((prev) => (prev + 1) % featuredVideos.length);
  };

  const previousVideo = () => {
    setActiveVideo(
      (prev) => (prev - 1 + featuredVideos.length) % featuredVideos.length
    );
  };

  return (
    <section className="bg-[#F5F0E8] px-6 py-8 md:px-12 md:py-10">

      <div className="mx-auto max-w-7xl">

        

        <div className="grid items-center gap-8 md:grid-cols-2 md:gap-16">

          {/* VIDEO CAROUSEL */}
          <div className="relative mx-auto w-full max-w-[340px]">

            {/* VIDEO */}
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#30251F]">

              <video
                key={currentVideo.src}
                className="absolute inset-0 h-full w-full object-cover"
                controls
                playsInline
                preload="metadata"
              >
                <source
                  src={currentVideo.src}
                  type="video/mp4"
                />
                Your browser does not support video playback.
              </video>

            </div>

            {/* PREVIOUS BUTTON */}
            <button
              onClick={previousVideo}
              aria-label="Previous video"
              className="absolute left-2 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-[#F5F0E8]/90 text-[#3D3533] shadow-md transition hover:bg-[#B36A5E] hover:text-white"
            >
              <span className="text-2xl leading-none">‹</span>
            </button>

            {/* NEXT BUTTON */}
            <button
              onClick={nextVideo}
              aria-label="Next video"
              className="absolute right-2 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-[#F5F0E8]/90 text-[#3D3533] shadow-md transition hover:bg-[#B36A5E] hover:text-white"
            >
              <span className="text-2xl leading-none">›</span>
            </button>

            {/* INDICATORS */}
            <div className="mt-3 flex justify-center gap-2">
              {featuredVideos.map((video, index) => (
                <button
                  key={video.src}
                  onClick={() => setActiveVideo(index)}
                  aria-label={`Show video ${index + 1}`}
                  className={`h-1.5 rounded-full transition-all ${
                    activeVideo === index
                      ? "w-7 bg-[#B36A5E]"
                      : "w-2 bg-[#3D3533]/25"
                  }`}
                />
              ))}
            </div>

          </div>

          {/* PROJECT INFORMATION */}
          <div className="mx-auto w-full max-w-xl">

           

            <h2 className="font-heading text-3xl leading-tight text-[#3D3533] md:text-5xl">
              {currentVideo.title}
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#3D3533]/65 md:text-base">
              {currentVideo.description}
            </p>

            {/* PROJECT DETAILS */}
            <div className="mt-6 border-t border-[#3D3533]/15">

              {[
                ["Location", currentVideo.location],
                ["Area", currentVideo.area],
                ["Year", currentVideo.year],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex justify-between gap-4 border-b border-[#3D3533]/15 py-4 text-xs"
                >
                  <span className="text-[#3D3533]/50">
                    {label}
                  </span>

                  <span className="text-right text-[#3D3533]">
                    {value}
                  </span>
                </div>
              ))}

            </div>

            <p className="mt-5 text-[9px] uppercase tracking-[0.2em] text-[#3D3533]/45">
              Video 0{activeVideo + 1} / 0{featuredVideos.length}
            </p>

          </div>

        </div>
      </div>
    </section>
  );
}