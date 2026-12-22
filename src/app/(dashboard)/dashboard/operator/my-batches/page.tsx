import type { Metadata } from "next";
import MyBatches from "@/components/dashboard/my-batches";
import { requireRole } from "@/lib/auth-server";

export const instant = false;

export const metadata: Metadata = {
  title: "My Batches | KrishiHaat",
};

export default async function MyBatchesPage() {
  const { user } = await requireRole("operator", "/dashboard/operator/my-batches");

  return <MyBatches canUploadImage={Boolean(user.isVerified)} />;
}
