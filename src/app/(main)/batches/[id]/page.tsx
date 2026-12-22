import { HarvestDate, T } from "@/components/public-language";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Alert, Button, Chip } from "@heroui/react";
import { FiArrowLeft, FiMapPin, FiShoppingBag } from "react-icons/fi";
import { PublicApiError, publicApiFetch } from "@/lib/api";
import { getCurrentUser } from "@/lib/auth-server";
import PreorderForm from "@/components/batches/preorder-form";
import type { PublicHarvestBatch } from "@/types/batch";

export const instant = false;

export const metadata: Metadata = {
  title: "Batch Details | KrishiHaat",
  description: "View a harvest batch, its available stock, and the farm behind it.",
};

const numberFormat = new Intl.NumberFormat("en-BD", { maximumFractionDigits: 3 });

const backLink = "/batches";
const actionClass = "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-green-700 px-5 py-3 font-semibold text-white transition hover:bg-green-800";

export default async function BatchDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[a-f\d]{24}$/i.test(id)) notFound();

  let batch: PublicHarvestBatch;
  try {
    batch = await publicApiFetch<PublicHarvestBatch>(`/batches/${id}`);
  } catch (error) {
    if (error instanceof PublicApiError && (error.status === 400 || error.status === 404)) {
      notFound();
    }

    return (
      <section className="mx-auto max-w-3xl space-y-5 px-4 py-12 sm:px-6">
        <Alert status="danger">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Title><T>{"Could not load this harvest batch"}</T></Alert.Title>
            <Alert.Description><T>{"Please try again later."}</T></Alert.Description>
          </Alert.Content>
        </Alert>
        <Link href={backLink} className={actionClass}>
          <FiArrowLeft aria-hidden /> <T>{"Back to Harvest Batches"}</T>
        </Link>
      </section>
    );
  }

  await connection();
  // Pre-order eligibility uses the current request time on the server.
  // eslint-disable-next-line react-hooks/purity
  const requestTime = Date.now();
  const user = await getCurrentUser();
  const soldOut = batch.availableKg <= 0;
  const harvestDate = new Date(batch.harvestDate);
  let preorderMessage = "";

  if (batch.status !== "open") {
    preorderMessage = "This batch is closed for pre-orders.";
  } else if (soldOut) {
    preorderMessage = "This batch is sold out.";
  } else if (harvestDate.getTime() <= requestTime) {
    preorderMessage = "The harvest date has passed.";
  } else if (user && (user.role ?? "user") !== "user") {
    preorderMessage = "Only buyers can place orders.";
  } else if (Math.ceil(batch.minOrderKg) > Math.floor(batch.availableKg)) {
    preorderMessage = "There is not enough stock for a minimum order.";
  }

  const details = [
    { label: "Harvest date", value: <HarvestDate value={batch.harvestDate} /> },
    { label: "Price per kg", value: `৳${numberFormat.format(batch.pricePerKg)}` },
    { label: "Minimum order", value: <>{numberFormat.format(batch.minOrderKg)} <T>{"kg"}</T></> },
    { label: "Delivery charge", value: `৳${numberFormat.format(batch.deliveryCharge)}` },
  ];

  return (
    <section className="mx-auto max-w-7xl space-y-6 px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <Link href={backLink} className="inline-flex items-center gap-2 text-sm font-semibold text-green-800 hover:text-green-950">
        <FiArrowLeft aria-hidden /> <T>{"Back to Harvest Batches"}</T>
      </Link>

      <article className="grid overflow-hidden rounded-3xl border border-green-100 bg-white shadow-sm lg:grid-cols-2">
        {/* API batch images are hosted remotely. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={batch.image}
          alt={batch.title}
          className="h-64 w-full bg-green-50 object-cover sm:h-96 lg:h-full"
        />

        <div className="min-w-0 space-y-6 p-5 sm:p-8">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <Chip color="success" variant="soft">{batch.cropName}</Chip>
              <Chip variant="soft">{batch.category}</Chip>
              <Chip color={soldOut ? "danger" : "success"} variant="soft" className="capitalize">
                <T>{soldOut ? "Sold Out" : batch.status}</T>
              </Chip>
            </div>
            <h1 className="break-words text-3xl font-bold tracking-tight text-green-950 sm:text-4xl">
              {batch.title}
            </h1>
            <p className="flex items-center gap-2 text-sm text-green-800">
              <FiMapPin aria-hidden /> {batch.district}
            </p>
            <p className="whitespace-pre-wrap break-words text-sm leading-6 text-gray-700 sm:text-base">
              {batch.description}
            </p>
          </div>

          <dl className="grid grid-cols-2 gap-4 rounded-2xl bg-green-50 p-4">
            {details.map(({ label, value }) => (
              <div key={label}>
                <dt className="text-sm text-gray-600"><T>{label}</T></dt>
                <dd className="font-semibold text-green-950">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="space-y-2">
            <p id="available-harvest-stock" className="font-semibold text-green-950">
              <T values={{ available: numberFormat.format(batch.availableKg), total: numberFormat.format(batch.totalKg) }}>{"{available} of {total} kg available"}</T>
            </p>
            <progress
              aria-labelledby="available-harvest-stock"
              value={batch.availableKg}
              max={batch.totalKg}
              className="block h-2 w-full overflow-hidden rounded-full accent-green-700"
            />
          </div>

          <div className="rounded-2xl border border-green-100 p-4">
            <h2 className="font-semibold text-green-950"><T>{"Farm and operator"}</T></h2>
            <p className="mt-1 text-sm text-gray-700">{batch.farmName}</p>
            <p className="text-sm text-gray-700">{batch.operatorName} · {batch.district}</p>
          </div>

          <div>
            {!preorderMessage && !user ? (
              <Link
                href={{ pathname: "/login", query: { redirect: `/batches/${batch._id}` } }}
                className={actionClass}
              >
                <FiShoppingBag aria-hidden /> <T>{"Pre-order Now"}</T>
              </Link>
            ) : !preorderMessage && user ? (
              <PreorderForm
                key={batch._id}
                batch={batch}
                buyer={{
                  name: user.name,
                  email: user.email,
                  phone: user.phone,
                  district: user.district,
                  address: user.address,
                }}
              />
            ) : (
              <>
                <Button type="button" isDisabled aria-describedby="preorder-message" className="min-h-11">
                  <FiShoppingBag aria-hidden /> <T>{"Pre-order Now"}</T>
                </Button>
                <p id="preorder-message" className="mt-2 text-sm text-gray-600">
                  <T>{preorderMessage}</T>
                </p>
              </>
            )}
          </div>
        </div>
      </article>
    </section>
  );
}
