import { FiClock, FiHeart, FiMapPin, FiShoppingBag } from "react-icons/fi";
import { requireRole, type AppUser } from "@/lib/auth-server";

export const instant = false;

const cards = [
  {
    icon: FiShoppingBag,
    title: "My pre-orders",
    text: "You have no pre-orders yet.",
  },
  {
    icon: FiHeart,
    title: "Saved harvests",
    text: "Harvests you save will appear here.",
  },
  {
    icon: FiClock,
    title: "Delivery updates",
    text: "Delivery updates will appear here.",
  },
];

export default async function UserDashboardPage() {
  const session = await requireRole("user", "/dashboard/user");
  const user = session.user as AppUser;

  return (
    <div className="space-y-6">
      <div className="rounded-[24px] bg-[#14532d] p-6 text-white sm:p-8">
        <p className="text-sm font-medium text-lime-200">Buyer dashboard</p>
        <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
          Welcome back, {user.name?.split(" ")[0] || "friend"}
        </h1>
        <p className="mt-2 max-w-xl text-sm leading-6 text-lime-50/85">
          Track your harvest pre-orders and deliveries from verified farmer
          groups across Bangladesh.
        </p>

        <div className="mt-5 flex flex-wrap gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-lime-50">
            <FiMapPin className="size-3.5" />
            {user.district || "District not set"}
          </span>
          <span className="rounded-full bg-white/10 px-3 py-1.5 text-lime-50">
            {user.email}
          </span>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {cards.map(({ icon: Icon, title, text }) => (
          <div
            key={title}
            className="rounded-2xl border border-green-900/10 bg-white p-5 shadow-sm"
          >
            <span className="grid size-10 place-items-center rounded-xl bg-green-100 text-green-800">
              <Icon className="size-5" />
            </span>
            <h2 className="mt-4 text-sm font-semibold text-green-950">
              {title}
            </h2>
            <p className="mt-1 text-sm leading-6 text-gray-500">{text}</p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-green-900/10 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-green-950">
          Start pre-ordering
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-500">
          Browse open harvest batches from verified farmer groups. Your
          pre-orders and delivery updates will be shown on this dashboard.
        </p>
      </div>
    </div>
  );
}
