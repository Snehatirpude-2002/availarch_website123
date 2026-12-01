import AdminLayout from "@/components/admin/AdminLayout";

const notifications = [
  {
    title: "New Enquiry",
    description: "Receive notifications when a client submits an enquiry.",
  },
  {
    title: "Consultation Request",
    description: "Receive notifications for new consultation bookings.",
  },
  {
    title: "New Review",
    description: "Receive notifications when a client submits a review.",
  },
  {
    title: "Consultation Reminder",
    description: "Receive reminders about upcoming consultations.",
  },
];

export default function NotificationsPage() {
  return (
    <AdminLayout
      title="Notifications"
      description="Manage your notification preferences"
    >

      <div className="max-w-2xl rounded-xl border border-[#E7DED4] bg-white p-6">

        <h2 className="font-heading text-2xl text-[#44352B]">
          Notification Preferences
        </h2>

        <p className="mt-2 text-sm text-[#8C8178]">
          Choose which notifications you want to receive.
        </p>

        <div className="mt-8 divide-y divide-[#F0E9E1]">

          {notifications.map((item) => (

            <div
              key={item.title}
              className="flex items-center justify-between gap-4 py-5"
            >

              <div>

                <h3 className="text-sm font-medium text-[#44352B]">
                  {item.title}
                </h3>

                <p className="mt-1 text-xs leading-5 text-[#8C8178]">
                  {item.description}
                </p>

              </div>

              <input
                type="checkbox"
                defaultChecked
                className="h-4 w-4 shrink-0 accent-[#44352B]"
              />

            </div>

          ))}

        </div>

        <button className="mt-6 rounded-lg bg-[#44352B] px-5 py-3 text-sm text-white hover:bg-[#5A473A]">
          Save Preferences
        </button>

      </div>

    </AdminLayout>
  );
}