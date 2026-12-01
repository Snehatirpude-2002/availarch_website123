"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import AdminLayout from "@/components/admin/AdminLayout";

import {
  Search,
  Star,
  Check,
  X,
  Eye,
} from "lucide-react";

import { isAdminLoggedIn } from "../adminAuth";

const reviews = [
  {
    name: "Rahul Sharma",
    location: "Pune",
    project: "Residential",
    rating: 5,
    review:
      "AvailArch transformed our living space. The design was beautiful and the entire process was smooth.",
    status: "Pending",
    date: "23 Nov 2026",
  },
  {
    name: "Neha Patel",
    location: "Mumbai",
    project: "Commercial",
    rating: 5,
    review:
      "Professional team, thoughtful designs and excellent attention to detail.",
    status: "Published",
    date: "22 Nov 2026",
  },
];

export default function TestimonialsPage() {
  const router = useRouter();

  useEffect(() => {
    if (!isAdminLoggedIn()) {
      router.replace("/admin/login");
    }
  }, [router]);

  if (typeof window !== "undefined" && !isAdminLoggedIn()) {
    return null;
  }

  return (
    <AdminLayout
      title="Testimonials"
      description="Manage client reviews and testimonials"
    >

      {/* HEADING */}
      <div className="mb-6">

        <h2 className="font-heading text-3xl text-[#44352B]">
          Client Reviews
        </h2>

        <p className="mt-2 text-sm text-[#8C8178]">
          Review, approve and manage testimonials submitted by clients.
        </p>

      </div>

      {/* STATS */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">

        {[
          {
            title: "Total Reviews",
            value: "24",
          },
          {
            title: "Pending",
            value: "05",
          },
          {
            title: "Published",
            value: "19",
          },
        ].map((item) => (

          <div
            key={item.title}
            className="rounded-xl border border-[#E7DED4] bg-white p-5"
          >

            <p className="text-sm text-[#8C8178]">
              {item.title}
            </p>

            <h3 className="mt-2 text-3xl text-[#44352B]">
              {item.value}
            </h3>

          </div>

        ))}

      </div>

      {/* FILTERS */}
      <div className="mb-6 flex flex-wrap gap-3">

        <button className="rounded-lg bg-[#44352B] px-4 py-2 text-sm text-white">
          All Reviews
        </button>

        <button className="rounded-lg border border-[#E7DED4] bg-white px-4 py-2 text-sm text-[#8C8178]">
          Pending
        </button>

        <button className="rounded-lg border border-[#E7DED4] bg-white px-4 py-2 text-sm text-[#8C8178]">
          Published
        </button>

      </div>

      {/* SEARCH */}
      <div className="mb-6 flex h-11 max-w-sm items-center gap-2 rounded-lg border border-[#E7DED4] bg-white px-3">

        <Search size={16} className="text-[#A99A8C]" />

        <input
          type="text"
          placeholder="Search client reviews..."
          className="w-full bg-transparent text-sm outline-none"
        />

      </div>

      {/* REVIEWS */}
      <div className="space-y-4">

        {reviews.map((review) => (

          <div
            key={review.name}
            className="rounded-xl border border-[#E7DED4] bg-white p-5 md:p-6"
          >

            {/* HEADER */}
            <div className="flex flex-col justify-between gap-4 md:flex-row">

              <div>

                <h3 className="text-sm font-medium text-[#44352B]">
                  {review.name}
                </h3>

                <p className="mt-1 text-xs text-[#8C8178]">
                  {review.location} · {review.project}
                </p>

                <div className="mt-3 flex gap-1">

                  {Array.from({ length: review.rating }).map((_, index) => (

                    <Star
                      key={index}
                      size={15}
                      fill="#C89F9C"
                      className="text-[#C89F9C]"
                    />

                  ))}

                </div>

              </div>

              <div>

                <span
                  className={`rounded-full px-3 py-1 text-xs ${
                    review.status === "Pending"
                      ? "bg-[#F5E8D7] text-[#8B6845]"
                      : "bg-[#E5EFE5] text-[#587458]"
                  }`}
                >
                  {review.status}
                </span>

                <p className="mt-2 text-xs text-[#A99A8C]">
                  {review.date}
                </p>

              </div>

            </div>

            {/* REVIEW */}
            <p className="mt-5 text-sm leading-7 text-[#6F6258]">
              {review.review}
            </p>

            {/* ACTIONS */}
            <div className="mt-5 flex flex-wrap gap-3 border-t border-[#F0E9E1] pt-4">

              <button className="flex items-center gap-2 rounded-lg border border-[#E7DED4] px-4 py-2 text-xs text-[#44352B] hover:bg-[#FCFAF7]">
                <Eye size={15} />

                View
              </button>

              {review.status === "Pending" && (

                <>
                  <button className="flex items-center gap-2 rounded-lg bg-[#44352B] px-4 py-2 text-xs text-white hover:bg-[#5A473A]">
                    <Check size={15} />

                    Approve
                  </button>

                  <button className="flex items-center gap-2 rounded-lg border border-red-200 px-4 py-2 text-xs text-red-500 hover:bg-red-50">
                    <X size={15} />

                    Reject
                  </button>
                </>

              )}

            </div>

          </div>

        ))}

      </div>

    </AdminLayout>
  );
}