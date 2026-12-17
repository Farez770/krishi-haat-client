import Link from "next/link";
import { ArrowRight } from "lucide-react";
import BatchCard, { type Batch } from "@/components/home/batch-card";

const batches: Batch[] = [
  {
    id: "b1",
    title: "Rajshahi Himsagar Mango, Early Harvest",
    cropName: "Himsagar Mango",
    district: "Rajshahi",
    harvestDate: "2026-06-10",
    pricePerKg: 120,
    availableKg: 840,
    farmName: "Barind Mango Growers",
    image:
      "https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "b2",
    title: "Chapainawabganj Sweet Lychee Batch",
    cropName: "Lychee",
    district: "Chapainawabganj",
    harvestDate: "2026-06-18",
    pricePerKg: 180,
    availableKg: 320,
    farmName: "Nawabganj Orchard Group",
    image:
      "https://images.unsplash.com/photo-1596591606975-97ee5cef3a1e?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "b3",
    title: "Chinigura Aromatic Rice, New Season",
    cropName: "Chinigura Rice",
    district: "Natore",
    harvestDate: "2026-07-02",
    pricePerKg: 85,
    availableKg: 1500,
    farmName: "Padma Rice Collective",
    image:
      "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "b4",
    title: "Sundarbans Wildflower Honey",
    cropName: "Sundarbans Honey",
    district: "Khulna",
    harvestDate: "2026-06-28",
    pricePerKg: 650,
    availableKg: 160,
    farmName: "Mangrove Honey Keepers",
    image:
      "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "b5",
    title: "Bogura Fresh Tomato Harvest",
    cropName: "Tomato",
    district: "Bogura",
    harvestDate: "2026-05-30",
    pricePerKg: 45,
    availableKg: 2200,
    farmName: "Bogura Field Farmers",
    image:
      "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "b6",
    title: "Natore Langra Mango, Limited Batch",
    cropName: "Langra Mango",
    district: "Natore",
    harvestDate: "2026-06-14",
    pricePerKg: 135,
    availableKg: 95,
    farmName: "Langra Grove Cooperative",
    image:
      "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=900&q=80",
  },
];

export default function OpenBatches() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 md:text-5xl">
            Open Harvest Batches
          </h2>
          <p className="mt-2 text-gray-600 md:text-lg">
            Latest batches ready for pre-order.
          </p>
        </div>
        <Link
          href="/batches"
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-black/10 bg-green-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-green-800 md:text-base"
        >
          View all batches <ArrowRight className="size-4" />
        </Link>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {batches.map((batch, index) => (
          <BatchCard key={batch.id} batch={batch} index={index} />
        ))}
      </div>
    </section>
  );
}
