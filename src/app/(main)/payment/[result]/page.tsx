import Link from "next/link";
import { notFound } from "next/navigation";
import PaymentResult from "@/components/batches/payment-result";
import { requireRole } from "@/lib/auth-server";

export const instant = false;

export default async function PaymentResultPage({ params, searchParams }: {
  params: Promise<{ result: string }>;
  searchParams: Promise<{ orderId?: string; attemptId?: string }>;
}) {
  const { result } = await params;
  if (result !== "success" && result !== "fail" && result !== "cancel") notFound();
  const { orderId, attemptId } = await searchParams;
  const query = new URLSearchParams();
  if (typeof orderId === "string" && /^[a-f\d]{24}$/i.test(orderId)) query.set("orderId", orderId);
  if (typeof attemptId === "string" && /^[a-f\d]{24}$/i.test(attemptId)) query.set("attemptId", attemptId);
  await requireRole("user", `/payment/${result}?${query}`);

  return (
    <section className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      {query.has("orderId") ? (
        <PaymentResult orderId={query.get("orderId")!} attemptId={query.get("attemptId")} result={result} />
      ) : (
        <div className="space-y-4 rounded-2xl border border-green-100 bg-white p-6">
          <h1 className="text-2xl font-bold text-green-950">Payment status</h1>
          <p>Open My Orders to find the order and its current payment status.</p>
          <Link href="/dashboard/user/orders" className="font-semibold text-green-800 underline">My Orders</Link>
        </div>
      )}
    </section>
  );
}
