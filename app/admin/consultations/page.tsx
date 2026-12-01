"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import AdminLayout from "@/components/admin/AdminLayout";

import {
  Search,
  CalendarDays,
  Clock,
  Eye,
} from "lucide-react";

import { isAdminLoggedIn } from "../adminAuth";

const consultations = [
  {
    name: "Priya Mehta",
    project: "3BHK Apartment",
    budget: "₹10–20 Lakhs",
    date: "25 Nov 2026",
    time: "11:00 AM",
    status: "Scheduled",
  },
  {
    name: "Arjun Shah",
    project: "Office Interior",
    budget: "₹20–50 Lakhs",
    date: "26 Nov 2026",
    time: "3:30 PM",
    status: "Pending",
  },
  {
    name: "Sneha Kulkarni",
    project: "Villa",
    budget: "₹50 Lakhs+",
    date: "28 Nov 2026",
    time: "12:00 PM",
    status: "New",
  },
];

export default function ConsultationsPage() {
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
      title="Book Consultation"
      description="Manage client consultation requests and meetings"
    >

      {/* HEADING */}
      <div className="mb-6">

        <h2 className="font-heading text-3xl text-[#44352B]">
          Consultations
        </h2>

        <p className="mt-2 text-sm text-[#8C8178]">
          Schedule, manage and track client consultations.
        </p>

      </div>

      {/* STATS */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">

        {[
          {
            title: "Total Requests",
            value: "12",
          },
          {
            title: "Scheduled",
            value: "05",
          },
          {
            title: "Pending",
            value: "04",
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

      {/* SEARCH */}
      <div className="mb-6 flex h-11 max-w-sm items-center gap-2 rounded-lg border border-[#E7DED4] bg-white px-3">

        <Search size={16} className="text-[#A99A8C]" />

        <input
          type="text"
          placeholder="Search consultations..."
          className="w-full bg-transparent text-sm outline-none"
        />

      </div>

      {/* TABLE */}
      <div className="overflow-hidden rounded-xl border border-[#E7DED4] bg-white">

        <div className="overflow-x-auto">

          <table className="w-full min-w-[800px]">

            <thead className="bg-[#FCFAF7]">

              <tr className="border-b border-[#E7DED4]">

                <th className="px-5 py-4 text-left text-xs text-[#8C8178]">
                  CLIENT
                </th>

                <th className="px-5 py-4 text-left text-xs text-[#8C8178]">
                  PROJECT
                </th>

                <th className="px-5 py-4 text-left text-xs text-[#8C8178]">
                  BUDGET
                </th>

                <th className="px-5 py-4 text-left text-xs text-[#8C8178]">
                  DATE & TIME
                </th>

                <th className="px-5 py-4 text-left text-xs text-[#8C8178]">
                  STATUS
                </th>

                <th className="px-5 py-4 text-left text-xs text-[#8C8178]">
                  ACTION
                </th>

              </tr>

            </thead>

            <tbody>

              {consultations.map((item) => (

                <tr
                  key={item.name}
                  className="border-b border-[#F0E9E1] hover:bg-[#FCFAF7]"
                >

                  <td className="px-5 py-4">

                    <p className="text-sm font-medium text-[#44352B]">
                      {item.name}
                    </p>

                  </td>

                  <td className="px-5 py-4 text-sm text-[#8C8178]">
                    {item.project}
                  </td>

                  <td className="px-5 py-4 text-sm text-[#8C8178]">
                    {item.budget}
                  </td>

                  <td className="px-5 py-4">

                    <div className="text-sm text-[#44352B]">
                      {item.date}
                    </div>

                    <div className="mt-1 flex items-center gap-1 text-xs text-[#8C8178]">
                      <Clock size={12} />

                      {item.time}
                    </div>

                  </td>

                  <td className="px-5 py-4">

                    <span className="rounded-full bg-[#F5F0E8] px-3 py-1 text-xs text-[#44352B]">
                      {item.status}
                    </span>

                  </td>

                  <td className="px-5 py-4">

                    <button className="flex items-center gap-2 text-xs text-[#B36A5E] hover:underline">
                      <Eye size={15} />

                      View
                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </AdminLayout>
  );
}