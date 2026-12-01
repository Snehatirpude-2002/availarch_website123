import AdminLayout from "@/components/admin/AdminLayout";

export default function SecurityPage() {
  return (
    <AdminLayout
      title="Security"
      description="Manage your account security"
    >

      <div className="max-w-2xl rounded-xl border border-[#E7DED4] bg-white p-6">

        <h2 className="font-heading text-2xl text-[#44352B]">
          Change Password
        </h2>

        <p className="mt-2 text-sm text-[#8C8178]">
          Update your password to keep your account secure.
        </p>

        <div className="mt-8 space-y-5">

          <div>
            <label className="mb-2 block text-sm text-[#44352B]">
              Current Password
            </label>

            <input
              type="password"
              className="h-11 w-full rounded-lg border border-[#E7DED4] px-4 outline-none focus:border-[#B36A5E]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-[#44352B]">
              New Password
            </label>

            <input
              type="password"
              className="h-11 w-full rounded-lg border border-[#E7DED4] px-4 outline-none focus:border-[#B36A5E]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-[#44352B]">
              Confirm New Password
            </label>

            <input
              type="password"
              className="h-11 w-full rounded-lg border border-[#E7DED4] px-4 outline-none focus:border-[#B36A5E]"
            />
          </div>

          <button className="rounded-lg bg-[#44352B] px-5 py-3 text-sm text-white hover:bg-[#5A473A]">
            Update Password
          </button>

        </div>

      </div>

    </AdminLayout>
  );
}