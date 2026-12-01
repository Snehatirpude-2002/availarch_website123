"use client";

import {
  useState,
  useEffect,
  type ChangeEvent,
  type FormEvent,
} from "react";

type ProjectType = "Residential" | "Commercial";

const spaces: Record<ProjectType, string[]> = {
  Residential: [
    "All Spaces",
    "Kitchen",
    "Living Room",
    "Master Bedroom",
    "Children's Bedroom",
    "Guest Bedroom",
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

const additionalServices = [
  "Furniture Design",
  "3D Visualization",
  "Space Planning",
  "Renovation",
  "Other",
];

const designPreferences = [
  "Modern",
  "Minimalist",
  "Contemporary",
  "Traditional",
  "Luxury",
  "Not sure yet",
];

const timeOptions = [
  "Morning (10 am – 1 pm)",
  "Afternoon (1 pm – 4 pm)",
  "Evening (4 pm – 7 pm)",
];

const WHATSAPP_NUMBER = "917414997848";

export default function ContactForm() {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");

  const [projectType, setProjectType] =
    useState<ProjectType>("Residential");

  const [selectedSpaces, setSelectedSpaces] = useState<string[]>([
    "All Spaces",
  ]);

  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [areaSqFt, setAreaSqFt] = useState("");
  const [areaSqM, setAreaSqM] = useState("");

  const [selectedDesigns, setSelectedDesigns] = useState<string[]>([
    "Modern",
    "Contemporary",
  ]);

  const [description, setDescription] = useState("");
  const [files, setFiles] = useState<File[]>([]);

  const [meetingType, setMeetingType] = useState<
    "Phone call" | "Visit our studio"
  >("Phone call");

  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTime, setPreferredTime] = useState(
    "Morning (10 am – 1 pm)"
  );

  const [uploadError, setUploadError] = useState("");
  const [minDate, setMinDate] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Set minimum consultation date.
  useEffect(() => {
    const today = new Date();

    const formattedDate = [
      today.getFullYear(),
      String(today.getMonth() + 1).padStart(2, "0"),
      String(today.getDate()).padStart(2, "0"),
    ].join("-");

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMinDate(formattedDate);
  }, []);

  // Convert square feet to square metres.
  const handleSqFtChange = (value: string) => {
    setAreaSqFt(value);

    if (value === "") {
      setAreaSqM("");
      return;
    }

    const number = Number(value);

    if (Number.isFinite(number) && number >= 0) {
      setAreaSqM((number / 10.7639).toFixed(2));
    }
  };

  // Convert square metres to square feet.
  const handleSqMChange = (value: string) => {
    setAreaSqM(value);

    if (value === "") {
      setAreaSqFt("");
      return;
    }

    const number = Number(value);

    if (Number.isFinite(number) && number >= 0) {
      setAreaSqFt((number * 10.7639).toFixed(2));
    }
  };

  // Select or deselect project spaces.
  const toggleSpace = (space: string) => {
    if (space === "All Spaces") {
      setSelectedSpaces(["All Spaces"]);
      return;
    }

    setSelectedSpaces((previous) => {
      const withoutAll = previous.filter(
        (item) => item !== "All Spaces"
      );

      if (previous.includes(space)) {
        return withoutAll.filter((item) => item !== space);
      }

      return [...withoutAll, space];
    });
  };

  // Select or deselect additional services.
  const toggleService = (service: string) => {
    setSelectedServices((previous) =>
      previous.includes(service)
        ? previous.filter((item) => item !== service)
        : [...previous, service]
    );
  };

  // Select or deselect design preferences.
  const toggleDesign = (design: string) => {
    setSelectedDesigns((previous) =>
      previous.includes(design)
        ? previous.filter((item) => item !== design)
        : [...previous, design]
    );
  };

  // Change project type.
  const handleProjectTypeChange = (type: ProjectType) => {
    setProjectType(type);
    setSelectedSpaces(["All Spaces"]);
  };

  // Handle reference file uploads.
  const handleFileChange = (
    event: ChangeEvent<HTMLInputElement>
  ) => {
    const selectedFiles = Array.from(
      event.target.files || []
    );

    const validTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "application/pdf",
    ];

    const invalidFile = selectedFiles.find(
      (file) =>
        !validTypes.includes(file.type) ||
        file.size > 20 * 1024 * 1024
    );

    if (invalidFile) {
      setUploadError(
        "Please upload JPG, PNG, WEBP or PDF files up to 20 MB each."
      );

      event.target.value = "";
      return;
    }

    setUploadError("");

    setFiles((previous) => {
      const combined = [...previous, ...selectedFiles];

      return combined.filter(
        (file, index, array) =>
          array.findIndex(
            (item) =>
              item.name === file.name &&
              item.size === file.size
          ) === index
      );
    });

    event.target.value = "";
  };

  // Remove uploaded file.
  const removeFile = (index: number) => {
    setFiles((previous) =>
      previous.filter((_, fileIndex) => fileIndex !== index)
    );
  };

  // Create WhatsApp message containing project details.
  const createWhatsAppMessage = () => {
    return `
Hello AvailArch!

I would like to enquire about my interior design project.

PERSONAL INFORMATION
Name: ${fullName}
Phone: ${phone}
Email: ${email}
City: ${city || "Not provided"}

PROJECT DETAILS
Project Type: ${projectType}
Spaces: ${selectedSpaces.join(", ")}

Additional Services:
${
  selectedServices.length
    ? selectedServices.join(", ")
    : "Not specified"
}

Project Area:
${areaSqFt || "Not provided"} sq ft
${areaSqM || "Not provided"} sq m

DESIGN PREFERENCES
${
  selectedDesigns.length
    ? selectedDesigns.join(", ")
    : "Not specified"
}

PROJECT DESCRIPTION
${description || "Not provided"}

CONSULTATION PREFERENCE
Meeting Type: ${meetingType}
Preferred Date: ${preferredDate || "Not selected"}
Preferred Time: ${preferredTime}

REFERENCE FILES
${
  files.length
    ? files.map((file) => file.name).join(", ")
    : "No files uploaded"
}

Please contact me to discuss my project and quotation.

Thank you!
    `.trim();
  };

  // Submit form WITHOUT redirecting to WhatsApp.
  const handleSubmit = (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (isSubmitted) return;

    if (!/^[0-9+\s()-]{7,20}$/.test(phone.trim())) {
      alert("Please enter a valid phone number.");
      return;
    }

    if (selectedSpaces.length === 0) {
      alert("Please select at least one space.");
      return;
    }

    if (selectedDesigns.length === 0) {
      alert("Please select at least one design preference.");
      return;
    }

    if (!preferredDate) {
      alert("Please select your preferred consultation date.");
      return;
    }

    if (minDate && preferredDate < minDate) {
      alert("Please select today or a future date.");
      return;
    }

    // No WhatsApp redirect here.
    // Backend/database integration will be added separately.
    setIsSubmitted(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const inputStyle =
    "mt-1.5 w-full rounded-lg border border-[#E5DDD3] bg-white px-4 py-3 text-sm text-[#44352C] outline-none transition focus:border-[#72543F] placeholder:text-[#AAA29B]";

  const labelStyle =
    "text-xs font-medium text-[#806B59]";

  const cardStyle =
    "rounded-xl border border-[#E8DCCE] bg-white p-5 md:p-6";

  const titleStyle =
    "font-heading text-xl font-bold text-[#44352C]";

  const chipStyle = (active: boolean) =>
    `rounded-full border px-4 py-2 text-xs transition-all duration-200 ${
      active
        ? "border-[#624A39] bg-[#624A39] text-white"
        : "border-[#E2D3C2] bg-[#F7F2EB] text-[#806B59] hover:border-[#624A39]"
    }`;

  // One reusable WhatsApp icon.
  const WhatsAppIcon = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.08 0C5.5 0 .15 5.35.15 11.93c0 2.1.55 4.15 1.6 5.96L.05 24l6.27-1.64a11.9 11.9 0 0 0 5.75 1.46h.01c6.58 0 11.93-5.35 11.93-11.93a11.86 11.86 0 0 0-3.49-8.41ZM12.08 21.8h-.01a9.88 9.88 0 0 1-5.03-1.37l-.36-.21-3.72.98.99-3.63-.24-.37a9.86 9.86 0 0 1-1.51-5.27c0-5.46 4.44-9.9 9.9-9.9a9.84 9.84 0 0 1 7 2.9 9.84 9.84 0 0 1 2.9 7c0 5.46-4.45 9.9-9.92 9.9Zm5.43-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.46-.88-.78-1.47-1.74-1.64-2.04-.17-.3-.02-.61.13-.76.13-.17.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.09 4.48.71.31 1.37.2 1.89.12.58-.09 1.76-.72 2.01-1.42.25-.7.17-1.3.1-1.42-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );

  return (
    <section className="bg-[#F5F0E8] px-4 py-10 md:px-10 md:py-12">
      <div className="mx-auto max-w-4xl">

        <form onSubmit={handleSubmit}>
          <div className="grid items-start gap-5">
            <div className="space-y-4">

              {/* PERSONAL INFORMATION */}
              <div className={cardStyle}>
                <div className="mb-5 flex items-center gap-3">
                  <h2 className={titleStyle}>
                    Personal information
                  </h2>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className={labelStyle}>
                    Full name *
                    <input
                      required
                      type="text"
                      value={fullName}
                      onChange={(e) =>
                        setFullName(e.target.value)
                      }
                      placeholder="Your name"
                      className={inputStyle}
                    />
                  </label>

                  <label className={labelStyle}>
                    Phone *
                    <input
                      required
                      type="tel"
                      value={phone}
                      onChange={(e) =>
                        setPhone(e.target.value)
                      }
                      placeholder="+91"
                      className={inputStyle}
                    />
                  </label>

                  <label className={labelStyle}>
                    Email *
                    <input
                      required
                      type="email"
                      value={email}
                      onChange={(e) =>
                        setEmail(e.target.value)
                      }
                      placeholder="you@email.com"
                      className={inputStyle}
                    />
                  </label>

                  <label className={labelStyle}>
                    City
                    <input
                      type="text"
                      value={city}
                      onChange={(e) =>
                        setCity(e.target.value)
                      }
                      placeholder="Your city"
                      className={inputStyle}
                    />
                  </label>
                </div>
              </div>

              {/* PROJECT DETAILS */}
              <div className={cardStyle}>
                <div className="mb-5 flex items-center gap-3">
                  <h2 className={titleStyle}>
                    Project details
                  </h2>
                </div>

                <div className="space-y-5">

                  <div>
                    <p className={labelStyle}>Project type *</p>

                    <div className="mt-2 flex flex-wrap gap-2">
                      {(
                        ["Residential", "Commercial"] as ProjectType[]
                      ).map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() =>
                            handleProjectTypeChange(type)
                          }
                          className={chipStyle(
                            projectType === type
                          )}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className={labelStyle}>Select spaces *</p>

                    <p className="mt-1 text-xs text-[#A08D7B]">
                      You can select multiple spaces.
                    </p>

                    <div className="mt-3 flex flex-wrap gap-2">
                      {spaces[projectType].map((space) => (
                        <button
                          key={space}
                          type="button"
                          onClick={() => toggleSpace(space)}
                          className={chipStyle(
                            selectedSpaces.includes(space)
                          )}
                        >
                          {space}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className={labelStyle}>
                      Additional services required
                    </p>

                    <div className="mt-3 flex flex-wrap gap-2">
                      {additionalServices.map((service) => (
                        <button
                          key={service}
                          type="button"
                          onClick={() => toggleService(service)}
                          className={chipStyle(
                            selectedServices.includes(service)
                          )}
                        >
                          {service}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className={labelStyle}>Project area</p>

                    <div className="mt-2 grid gap-4 sm:grid-cols-2">
                      <label className={labelStyle}>
                        Area (sq ft)
                        <input
                          type="number"
                          min="0"
                          step="any"
                          value={areaSqFt}
                          onChange={(e) =>
                            handleSqFtChange(e.target.value)
                          }
                          placeholder="e.g. 1200"
                          className={inputStyle}
                        />
                      </label>

                      <label className={labelStyle}>
                        Area (sq m)
                        <input
                          type="number"
                          min="0"
                          step="any"
                          value={areaSqM}
                          onChange={(e) =>
                            handleSqMChange(e.target.value)
                          }
                          placeholder="e.g. 111.48"
                          className={inputStyle}
                        />
                      </label>
                    </div>

                    <p className="mt-2 text-[11px] text-[#A08D7B]">
                      Enter your area in either box. The other
                      unit will be calculated automatically.
                    </p>
                  </div>
                </div>
              </div>

              {/* DESIGN PREFERENCES */}
              <div className={cardStyle}>
                <div className="mb-5 flex items-center gap-3">
                  <h2 className={titleStyle}>
                    Design preferences
                  </h2>
                </div>

                <div className="flex flex-wrap gap-2">
                  {designPreferences.map((design) => (
                    <button
                      key={design}
                      type="button"
                      onClick={() => toggleDesign(design)}
                      className={chipStyle(
                        selectedDesigns.includes(design)
                      )}
                    >
                      {design}
                    </button>
                  ))}
                </div>
              </div>

              {/* PROJECT DESCRIPTION */}
              <div className={cardStyle}>
                <div className="mb-5 flex items-center gap-3">
                  <h2 className={titleStyle}>
                    Project description
                  </h2>
                </div>

                <textarea
                  rows={5}
                  value={description}
                  onChange={(e) =>
                    setDescription(e.target.value)
                  }
                  placeholder="Tell us about your space, your needs and your ideas..."
                  className={`${inputStyle} resize-y`}
                />
              </div>

              {/* REFERENCE IMAGES */}
              <div className={cardStyle}>
                <div className="mb-5 flex items-center gap-3">
                  <h2 className={titleStyle}>
                    Reference images
                  </h2>
                </div>

                <label className="flex min-h-[125px] cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-[#CDB49C] bg-[#F7F2EB] px-4 py-6 text-center transition hover:bg-[#F1E8DC]">
                  <span className="text-2xl text-[#A4775C]">
                    +
                  </span>

                  <span className="mt-1 text-sm text-[#806B59]">
                    Upload inspiration photos, floor plans or sketches
                  </span>

                  <span className="mt-1 text-xs text-[#A08D7B]">
                    JPG, PNG, WEBP or PDF, up to 20 MB each
                  </span>

                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,application/pdf"
                    multiple
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>

                {uploadError && (
                  <p className="mt-3 text-xs text-red-600">
                    {uploadError}
                  </p>
                )}

                {files.length > 0 && (
                  <div className="mt-4 space-y-2">
                    {files.map((file, index) => (
                      <div
                        key={`${file.name}-${index}`}
                        className="flex items-center justify-between gap-3 rounded-lg bg-[#F7F2EB] px-3 py-2"
                      >
                        <span className="truncate text-xs text-[#624A39]">
                          {file.name}
                        </span>

                        <button
                          type="button"
                          onClick={() => removeFile(index)}
                          className="shrink-0 text-xs text-red-600 hover:underline"
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* CONSULTATION PREFERENCES */}
              <div className={cardStyle}>
                <div className="mb-5 flex items-center gap-3">
                  <h2 className={titleStyle}>
                    Consultation preferences
                  </h2>
                </div>

                <div className="space-y-5">

                  <div>
                    <p className={labelStyle}>
                      How would you like to meet?
                    </p>

                    <div className="mt-2 flex flex-wrap gap-2">
                      {(
                        ["Phone call", "Visit our studio"] as const
                      ).map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setMeetingType(type)}
                          className={chipStyle(
                            meetingType === type
                          )}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className={labelStyle}>
                      Preferred date *
                      <input
                        required
                        type="date"
                        min={minDate}
                        value={preferredDate}
                        onChange={(e) =>
                          setPreferredDate(e.target.value)
                        }
                        className={inputStyle}
                      />
                    </label>

                    <label className={labelStyle}>
                      Preferred time
                      <select
                        value={preferredTime}
                        onChange={(e) =>
                          setPreferredTime(e.target.value)
                        }
                        className={inputStyle}
                      >
                        {timeOptions.map((time) => (
                          <option key={time} value={time}>
                            {time}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>
                </div>
              </div>

              {/* SUBMIT REQUEST */}
              {!isSubmitted && (
                <>
                  <button
                    type="submit"
                    className="w-full bg-[#624A39] px-6 py-4 text-xs font-medium uppercase tracking-[0.2em] text-white transition duration-300 hover:bg-[#49372B]"
                  >
                    Submit Request
                  </button>

                  <p className="text-center text-xs text-[#A08D7B]">
                    No payment needed. Your details are used to
                    contact you regarding your project.
                  </p>
                </>
              )}

              {/* SUCCESS MESSAGE */}
              {isSubmitted && (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-xl border border-[#B9D5BF] bg-[#F0F8F1] p-5 text-center"
                >
                  <h3 className="font-heading text-xl font-bold text-[#315B3A]">
                    Request submitted successfully!
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-[#55745B]">
                    Thank you for sharing your project details
                    with AvailArch.
                  </p>

                  <p className="mt-2 text-xs leading-5 text-[#718B75]">
                    You can use the WhatsApp button below if you
                    would also like to discuss your project directly.
                  </p>
                </div>
              )}

            </div>
          </div>
        </form>

        {/* ONE WHATSAPP BUTTON - WORKS BEFORE AND AFTER SUBMISSION */}
        <div className="mt-5">
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
              isSubmitted
                ? createWhatsAppMessage()
                : "Hello AvailArch! I would like to discuss quotation details for my interior design project."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#25A55B] bg-white px-5 py-4 text-xs font-medium uppercase tracking-[0.15em] text-[#218A4B] transition duration-300 hover:bg-[#F0FAF3]"
          >
            <WhatsAppIcon />
            Discuss Quotation on WhatsApp
          </a>
        </div>

      </div>
    </section>
  );
}