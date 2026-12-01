"use client";

import { useRef, useState } from "react";

export default function FeaturedReview() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const playVideo = async () => {
    if (!videoRef.current) return;

    try {
      if (videoRef.current.paused) {
        await videoRef.current.play();
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    } catch (error) {
      console.error("Video playback failed:", error);
    }
  };

  return (
    <section className="bg-[#F5F0E8] px-6 py-10 md:px-12 md:py-12">
      <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-[1.2fr_1fr]">

        {/* VIDEO REVIEW */}
        <div className="min-w-0">
          <div className="relative aspect-video overflow-hidden rounded-md bg-[#201B18]">

            <video
              ref={videoRef}
              className="h-full w-full object-contain"
              controls
              playsInline
              preload="metadata"
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onEnded={() => setIsPlaying(false)}
            >
              <source
                src="/videos/project-review.mp4"
                type="video/mp4"
              />

              Your browser does not support video playback.
            </video>

          </div>

          <div className="mt-3 flex items-center justify-between">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#3D3533]/60">
              Customer Video Testimonial
            </p>

            <button
              onClick={playVideo}
              className="text-xs text-[#87483E] hover:underline"
            >
              {isPlaying ? "Pause Video" : "Play Video"}
            </button>
          </div>
        </div>

        {/* CUSTOMER REVIEW */}
        <div className="flex flex-col justify-center rounded-md border border-[#E5DCD1] bg-white p-6 md:p-7">

          <div className="mb-3 font-heading text-4xl leading-none text-[#C89F9C]">
            “
          </div>

          <p className="font-heading text-lg leading-relaxed text-[#3D3533] md:text-xl">
            They turned our empty flat into a home we love coming back to.
            Every detail was planned, and the team finished on time.
          </p>

          <div className="mt-4 text-sm tracking-wider text-[#C58A24]">
            ★★★★★
          </div>

          <div className="mt-5 flex items-center gap-3 border-t border-[#3D3533]/10 pt-4">

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EDE4D8] font-heading text-lg text-[#44352B]">
              R
            </div>

            <div>
              <p className="text-sm font-medium text-[#3D3533]">
                Rahul Kulkarni
              </p>

              <p className="mt-0.5 text-xs text-[#3D3533]/60">
                Residential Project
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}