import AdminLayout from "@/components/admin/AdminLayout";

export default function ProfilePage() {
  return (
    <AdminLayout
      title="Profile"
      description="Manage your administrator profile"
    >

      <div className="max-w-2xl rounded-xl border border-[#E7DED4] bg-white p-6">

        <h2 className="font-heading text-2xl text-[#44352B]">
          Admin Profile
        </h2>

        <p className="mt-2 text-sm text-[#8C8178]">
          Update your personal account information.
        </p>

        <div className="mt-8 space-y-5">

          <div>
            <label className="mb-2 block text-sm text-[#44352B]">
              Full Name
            </label>

            <input
              type="text"
              defaultValue="Admin"
              className="h-11 w-full rounded-lg border border-[#E7DED4] px-4 text-sm outline-none focus:border-[#B36A5E]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-[#44352B]">
              Email Address
            </label>

            <input
              type="email"
              defaultValue="admin@availarch.com"
              className="h-11 w-full rounded-lg border border-[#E7DED4] px-4 text-sm outline-none focus:border-[#B36A5E]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-[#44352B]">
              Phone Number
            </label>

            <input
              type="tel"
              placeholder="+91"
              className="h-11 w-full rounded-lg border border-[#E7DED4] px-4 text-sm outline-none focus:border-[#B36A5E]"
            />
          </div>

          <button className="rounded-lg bg-[#44352B] px-5 py-3 text-sm text-white hover:bg-[#5A473A]">
            Save Changes
          </button>

        </div>

      </div>

    </AdminLayout>
  );
}