"use client";

import { useRef, useState } from "react";

export default function ReviewForm() {
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [projectType, setProjectType] = useState("");
  const [rating, setRating] = useState(5);
  const [review, setReview] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [message, setMessage] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);

  // ================= FILE UPLOAD =================

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const selectedFile = e.target.files?.[0];

    if (!selectedFile) return;

    if (selectedFile.size > 20 * 1024 * 1024) {
      setMessage("File size must be less than 20 MB.");
      e.target.value = "";
      setFile(null);
      return;
    }

    if (
      !selectedFile.type.startsWith("image/") &&
      !selectedFile.type.startsWith("video/")
    ) {
      setMessage("Please upload an image or video.");
      e.target.value = "";
      setFile(null);
      return;
    }

    setMessage("");
    setFile(selectedFile);
  };

  // ================= FORM SUBMISSION =================

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (
      !name.trim() ||
      !location.trim() ||
      !projectType ||
      !review.trim()
    ) {
      setMessage("Please fill in all required fields.");
      return;
    }

    // Frontend confirmation only.
    // Connect an API or database to save reviews permanently.

    setMessage("Thank you! Your review has been submitted.");

    setName("");
    setLocation("");
    setProjectType("");
    setRating(5);
    setReview("");
    setFile(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <section className="bg-[#F5F0E8] px-6 pb-14 pt-2 md:px-12 md:pb-16">

      <div className="mx-auto max-w-4xl">

        {/* ================= FORM CONTAINER ================= */}

        <div className="border border-[#E6DCCF] bg-white p-6 shadow-sm md:p-8">

          {/* HEADING */}

          <div className="mb-8">

            <p className="mb-2 text-[11px] uppercase tracking-[0.25em] text-[#92775F]">
              AvailArch / Client Feedback
            </p>

            <h2 className="font-heading text-2xl text-[#342820] md:text-3xl">
              Share your experience
            </h2>

            <p className="mt-2 text-sm text-[#92775F]">
              Your experience helps others make informed decisions.
            </p>

          </div>

          <form onSubmit={handleSubmit}>

            {/* ================= TOP GRID ================= */}

            <div className="grid gap-6 md:grid-cols-2">

              {/* LEFT SIDE */}

              <div className="space-y-5">

                {/* NAME */}

                <div>

                  <label className="mb-2 block text-xs text-[#644B39]">
                    Name *
                  </label>

                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-md border border-[#DED2C3] bg-[#F5F0E8] px-4 py-3 text-sm text-[#342820] placeholder:text-[#9B8B7D] outline-none transition-all duration-300 focus:border-[#92775F]"
                  />

                </div>

                {/* LOCATION */}

                <div>

                  <label className="mb-2 block text-xs text-[#644B39]">
                    Location *
                  </label>

                  <input
                    type="text"
                    required
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Your city or location"
                    className="w-full rounded-md border border-[#DED2C3] bg-[#F5F0E8] px-4 py-3 text-sm text-[#342820] placeholder:text-[#9B8B7D] outline-none transition-all duration-300 focus:border-[#92775F]"
                  />

                </div>

                {/* PROJECT TYPE */}

                <div>

                  <label className="mb-2 block text-xs text-[#644B39]">
                    Project Type *
                  </label>

                  <select
                    required
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    className="w-full rounded-md border border-[#DED2C3] bg-[#F5F0E8] px-4 py-3 text-sm text-[#342820] outline-none transition-all duration-300 focus:border-[#92775F]"
                  >

                    <option value="" disabled>
                      Select project type
                    </option>

                    <option value="Residential">
                      Residential
                    </option>

                    <option value="Commercial">
                      Commercial
                    </option>

                  </select>

                </div>

                {/* RATING */}

                <div>

                  <label className="mb-1 block text-xs text-[#644B39]">
                    Your Rating *
                  </label>

                  <div className="flex items-center gap-1">

                    {[1, 2, 3, 4, 5].map((star) => (

                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        aria-label={`Rate ${star} out of 5`}
                        className={`text-2xl transition-transform hover:scale-110 ${
                          star <= rating
                            ? "text-[#C68A2B]"
                            : "text-[#DED2C3]"
                        }`}
                      >
                        ★
                      </button>

                    ))}

                    <span className="ml-3 text-xs text-[#92775F]">
                      {rating} out of 5
                    </span>

                  </div>

                </div>

              </div>

              {/* ================= RIGHT SIDE - UPLOAD ================= */}

              <div>

                <label className="mb-2 block text-xs text-[#644B39]">
                  Share a photo or video
                </label>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*,video/*"
                  onChange={handleFileChange}
                  className="hidden"
                  id="review-upload"
                />

                <label
                  htmlFor="review-upload"
                  className="flex min-h-[180px] cursor-pointer flex-col items-center justify-center rounded-md border border-dashed border-[#C9B5A2] bg-[#F5F0E8] px-5 text-center transition-all duration-300 hover:border-[#92775F] hover:bg-[#EDE4D8]"
                >

                  <span className="mb-2 text-3xl leading-none text-[#A76A55]">
                    +
                  </span>

                  <span className="text-sm text-[#644B39]">
                    Drag and drop or browse
                  </span>

                  <span className="mt-1 text-[11px] text-[#9B8B7D]">
                    Images or videos, maximum 20 MB
                  </span>

                  {file && (
                    <span className="mt-3 max-w-full break-all text-xs text-[#644B39]">
                      Selected: {file.name}
                    </span>
                  )}

                </label>

              </div>

            </div>

            {/* ================= REVIEW DESCRIPTION ================= */}

            <div className="mt-6">

              <label className="mb-2 block text-xs text-[#644B39]">
                Tell us about your project *
              </label>

              <textarea
                required
                rows={5}
                value={review}
                onChange={(e) => setReview(e.target.value)}
                placeholder="What did we design for you, and how was the experience?"
                className="w-full resize-none rounded-md border border-[#DED2C3] bg-[#F5F0E8] px-4 py-3 text-sm leading-6 text-[#342820] placeholder:text-[#9B8B7D] outline-none transition-all duration-300 focus:border-[#92775F]"
              />

            </div>

            {/* ================= MESSAGE ================= */}

            {message && (

              <p
                role="status"
                className="mt-4 text-sm text-[#644B39]"
              >
                {message}
              </p>

            )}

            {/* ================= SUBMIT BUTTON ================= */}

            <button
              type="submit"
              className="mt-6 w-full bg-[#644B39] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.15em] text-white transition-all duration-300 hover:bg-[#92775F]"
            >
              Submit Review
            </button>

          </form>

        </div>

      </div>

    </section>
  );
}