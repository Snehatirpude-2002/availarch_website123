"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import AdminLayout from "@/components/admin/AdminLayout";

import {
  Mail,
  CalendarDays,
  Star,
  Users,
  ArrowUpRight,
  Clock,
} from "lucide-react";

import { isAdminLoggedIn } from "../adminAuth";

const stats = [
  {
    title: "Total Enquiries",
    value: "24",
    description: "All enquiries received",
    icon: Mail,
  },
  {
    title: "Consultations",
    value: "12",
    description: "Consultation requests",
    icon: CalendarDays,
  },
  {
    title: "Pending Reviews",
    value: "05",
    description: "Awaiting approval",
    icon: Star,
  },
  {
    title: "Potential Clients",
    value: "18",
    description: "Active conversations",
    icon: Users,
  },
];

export default function AdminDashboardPage() {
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
      title="Dashboard"
      description="Overview of your AvailArch activity"
    >

      {/* WELCOME */}
      <div className="mb-8">

        <div className="rounded-xl bg-[#44352B] p-7 text-white md:p-9">

          <p className="mb-3 text-xs tracking-[0.2em] text-[#C89F9C]">
            ADMIN WORKSPACE
          </p>

          <h2 className="font-heading text-3xl md:text-4xl">
            Welcome back, Admin.
          </h2>

          <p className="mt-3 max-w-xl text-sm leading-7 text-[#D5C8BB]">
            Here's what's happening with your enquiries,
            consultations and client reviews.
          </p>

        </div>

      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

        {stats.map((stat) => {
          const Icon = stat.icon;

          return (

            <div
              key={stat.title}
              className="rounded-xl border border-[#E7DED4] bg-white p-5"
            >

              <div className="mb-5 flex items-center justify-between">

                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F5F0E8] text-[#44352B]">
                  <Icon size={19} />
                </div>

                <ArrowUpRight
                  size={17}
                  className="text-[#A99A8C]"
                />

              </div>

              <p className="text-sm text-[#8C8178]">
                {stat.title}
              </p>

              <h3 className="mt-2 text-3xl font-medium text-[#44352B]">
                {stat.value}
              </h3>

              <p className="mt-2 text-xs text-[#A99A8C]">
                {stat.description}
              </p>

            </div>

          );

        })}

      </div>

      {/* LOWER CONTENT */}
      <div className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-2">

        {/* RECENT ENQUIRIES */}
        <div className="rounded-xl border border-[#E7DED4] bg-white p-6">

          <div className="mb-6 flex items-center justify-between">

            <div>

              <h3 className="font-heading text-2xl text-[#44352B]">
                Recent Enquiries
              </h3>

              <p className="mt-1 text-xs text-[#8C8178]">
                Latest client enquiries
              </p>

            </div>

            <a
              href="/admin/enquiries"
              className="text-xs font-medium text-[#B36A5E] hover:underline"
            >
              View All
            </a>

          </div>

          <div className="space-y-4">

            {[
              {
                name: "Rahul Sharma",
                project: "Residential Interior",
                status: "New",
              },
              {
                name: "Neha Patel",
                project: "Commercial Interior",
                status: "Contacted",
              },
              {
                name: "Amit Verma",
                project: "Furniture Design",
                status: "New",
              },
            ].map((item) => (

              <div
                key={item.name}
                className="flex items-center justify-between border-b border-[#F0E9E1] pb-4 last:border-0 last:pb-0"
              >

                <div>

                  <p className="text-sm font-medium text-[#44352B]">
                    {item.name}
                  </p>

                  <p className="mt-1 text-xs text-[#8C8178]">
                    {item.project}
                  </p>

                </div>

                <span className="rounded-full bg-[#F5F0E8] px-3 py-1 text-xs text-[#8C8178]">
                  {item.status}
                </span>

              </div>

            ))}

          </div>

        </div>

        {/* CONSULTATIONS */}
        <div className="rounded-xl border border-[#E7DED4] bg-white p-6">

          <div className="mb-6">

            <h3 className="font-heading text-2xl text-[#44352B]">
              Upcoming Consultations
            </h3>

            <p className="mt-1 text-xs text-[#8C8178]">
              Upcoming client meetings
            </p>

          </div>

          <div className="space-y-4">

            {[
              {
                name: "Priya Mehta",
                project: "3BHK Apartment",
                date: "25 November",
                time: "11:00 AM",
              },
              {
                name: "Arjun Shah",
                project: "Office Interior",
                date: "26 November",
                time: "3:30 PM",
              },
            ].map((item) => (

              <div
                key={item.name}
                className="flex gap-4 rounded-lg bg-[#FCFAF7] p-4"
              >

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#EDE4D8] text-[#44352B]">
                  <CalendarDays size={18} />
                </div>

                <div className="flex-1">

                  <p className="text-sm font-medium text-[#44352B]">
                    {item.name}
                  </p>

                  <p className="mt-1 text-xs text-[#8C8178]">
                    {item.project}
                  </p>

                  <div className="mt-2 flex items-center gap-2 text-xs text-[#A99A8C]">
                    <Clock size={13} />

                    {item.date} · {item.time}
                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>

      </div>

    </AdminLayout>
  );
}