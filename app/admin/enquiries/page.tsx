"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import AdminLayout from "@/components/admin/AdminLayout";

import { Search, Filter, Eye } from "lucide-react";

import { isAdminLoggedIn } from "../adminAuth";

const enquiries = [
  {
    name: "Rahul Sharma",
    email: "rahul@example.com",
    phone: "+91 9876543210",
    project: "Residential Interior",
    date: "23 Nov 2026",
    status: "New",
  },
  {
    name: "Neha Patel",
    email: "neha@example.com",
    phone: "+91 9876543211",
    project: "Commercial Interior",
    date: "22 Nov 2026",
    status: "Contacted",
  },
  {
    name: "Amit Verma",
    email: "amit@example.com",
    phone: "+91 9876543212",
    project: "Furniture Design",
    date: "21 Nov 2026",
    status: "New",
  },
];

export default function EnquiriesPage() {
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
      title="Send Enquiries"
      description="Manage enquiries received through your website"
    >

      {/* TOP */}
      <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row">

        <div>

          <h2 className="font-heading text-3xl text-[#44352B]">
            Enquiries
          </h2>

          <p className="mt-2 text-sm text-[#8C8178]">
            Manage and track potential clients.
          </p>

        </div>

        <div className="flex flex-wrap gap-3">

          {/* SEARCH */}
          <div className="flex h-11 items-center gap-2 rounded-lg border border-[#E7DED4] bg-white px-3">

            <Search size={16} className="text-[#A99A8C]" />

            <input
              type="text"
              placeholder="Search enquiries..."
              className="w-40 bg-transparent text-sm outline-none"
            />

          </div>

          {/* FILTER */}
          <button className="flex h-11 items-center gap-2 rounded-lg border border-[#E7DED4] bg-white px-4 text-sm text-[#44352B]">
            <Filter size={16} />

            Filter
          </button>

        </div>

      </div>

      {/* FILTER TABS */}
      <div className="mb-6 flex flex-wrap gap-2">

        {["All Enquiries", "New", "Contacted", "Converted", "Closed"].map(
          (tab, index) => (

            <button
              key={tab}
              className={`rounded-lg px-4 py-2 text-sm ${
                index === 0
                  ? "bg-[#44352B] text-white"
                  : "border border-[#E7DED4] bg-white text-[#8C8178]"
              }`}
            >
              {tab}
            </button>

          )
        )}

      </div>

      {/* TABLE */}
      <div className="overflow-hidden rounded-xl border border-[#E7DED4] bg-white">

        <div className="overflow-x-auto">

          <table className="w-full min-w-[700px]">

            <thead className="bg-[#FCFAF7]">

              <tr className="border-b border-[#E7DED4]">

                <th className="px-5 py-4 text-left text-xs font-medium text-[#8C8178]">
                  CLIENT
                </th>

                <th className="px-5 py-4 text-left text-xs font-medium text-[#8C8178]">
                  PROJECT TYPE
                </th>

                <th className="px-5 py-4 text-left text-xs font-medium text-[#8C8178]">
                  DATE
                </th>

                <th className="px-5 py-4 text-left text-xs font-medium text-[#8C8178]">
                  STATUS
                </th>

                <th className="px-5 py-4 text-left text-xs font-medium text-[#8C8178]">
                  ACTION
                </th>

              </tr>

            </thead>

            <tbody>

              {enquiries.map((item) => (

                <tr
                  key={item.email}
                  className="border-b border-[#F0E9E1] transition hover:bg-[#FCFAF7]"
                >

                  <td className="px-5 py-4">

                    <p className="text-sm font-medium text-[#44352B]">
                      {item.name}
                    </p>

                    <p className="mt-1 text-xs text-[#8C8178]">
                      {item.email}
                    </p>

                  </td>

                  <td className="px-5 py-4 text-sm text-[#8C8178]">
                    {item.project}
                  </td>

                  <td className="px-5 py-4 text-sm text-[#8C8178]">
                    {item.date}
                  </td>

                  <td className="px-5 py-4">

                    <span className="rounded-full bg-[#F5F0E8] px-3 py-1 text-xs text-[#44352B]">
                      {item.status}
                    </span>

                  </td>

                  <td className="px-5 py-4">

                    <button
                      className="flex items-center gap-2 text-xs text-[#B36A5E] hover:underline"
                    >
                      <Eye size={15} />

                      View Details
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