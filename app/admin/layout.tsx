import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AvailArch Admin",
  description: "AvailArch Administration Panel",
};

export default function AdminRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {children}
    </>
  );
}