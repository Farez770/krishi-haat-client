"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import { toast } from "@heroui/react";
import { FiCalendar, FiPackage, FiPlus, FiTag } from "react-icons/fi";
import { apiFetch } from "@/lib/api";

const categories = [
  "Fruits",
  "Vegetables",
  "Rice & Grain",
  "Honey & Dairy",
  "Fish",
  "Spice",
];

const units = ["kg", "piece", "dozen", "litre"];

const inputClass =
  "h-11 w-full rounded-lg border border-gray-200 bg-white px-3.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-green-700 focus:ring-2 focus:ring-green-700/15";

export default function AddBatchForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const payload = {
      cropName: String(formData.get("cropName") || "").trim(),
      category: String(formData.get("category") || ""),
      quantity: Number(formData.get("quantity") || 0),
      unit: String(formData.get("unit") || ""),
      price: Number(formData.get("price") || 0),
      harvestDate: String(formData.get("harvestDate") || ""),
    };

    if (
      !payload.cropName ||
      !payload.category ||
      !payload.quantity ||
      !payload.unit ||
      !payload.price ||
      !payload.harvestDate
    ) {
      toast.danger("Please fill in all the batch fields.");
      return;
    }

    setLoading(true);

    try {
      await apiFetch("/batches", {
        method: "POST",
        body: JSON.stringify(payload),
      });

      toast.success("Harvest batch created successfully.");
      router.push("/dashboard/operator");
      router.refresh();
    } catch (error) {
      toast.danger(
        error instanceof Error
          ? error.message
          : "Could not create the harvest batch.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-green-900/10 bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label
            htmlFor="cropName"
            className="text-sm font-semibold text-green-950"
          >
            Crop name <span className="text-red-500">*</span>
          </label>
          <div className="relative mt-1.5">
            <FiPackage className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
            <input
              id="cropName"
              name="cropName"
              type="text"
              placeholder="e.g. Fresh mangoes"
              className={`${inputClass} pl-10`}
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="category"
            className="text-sm font-semibold text-green-950"
          >
            Category <span className="text-red-500">*</span>
          </label>
          <div className="relative mt-1.5">
            <FiTag className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
            <select
              id="category"
              name="category"
              defaultValue=""
              className={`${inputClass} appearance-none pl-10`}
            >
              <option value="" disabled>
                Select a category
              </option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="harvestDate"
            className="text-sm font-semibold text-green-950"
          >
            Harvest date <span className="text-red-500">*</span>
          </label>
          <div className="relative mt-1.5">
            <FiCalendar className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
            <input
              id="harvestDate"
              name="harvestDate"
              type="date"
              className={`${inputClass} pl-10`}
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="quantity"
            className="text-sm font-semibold text-green-950"
          >
            Quantity <span className="text-red-500">*</span>
          </label>
          <input
            id="quantity"
            name="quantity"
            type="number"
            min="1"
            step="0.01"
            placeholder="e.g. 50"
            className={`${inputClass} mt-1.5`}
          />
        </div>

        <div>
          <label
            htmlFor="unit"
            className="text-sm font-semibold text-green-950"
          >
            Unit <span className="text-red-500">*</span>
          </label>
          <select
            id="unit"
            name="unit"
            defaultValue="kg"
            className={`${inputClass} mt-1.5 appearance-none`}
          >
            {units.map((unit) => (
              <option key={unit} value={unit}>
                {unit}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="price"
            className="text-sm font-semibold text-green-950"
          >
            Price per unit (BDT) <span className="text-red-500">*</span>
          </label>
          <input
            id="price"
            name="price"
            type="number"
            min="1"
            step="0.01"
            placeholder="e.g. 120"
            className={`${inputClass} mt-1.5`}
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="mt-6 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-green-800 px-6 text-sm font-semibold text-white transition hover:bg-green-900 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        <FiPlus className="size-4" />
        {loading ? "Creating batch..." : "Create Batch"}
      </button>
    </form>
  );
}
