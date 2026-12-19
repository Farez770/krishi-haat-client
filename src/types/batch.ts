import type { CropCategory } from "@/lib/crop-categories";

// Matches the Batch status enum from the assignment specification.
export type BatchStatus = "open" | "dispatched" | "delivered" | "cancelled";

// Final assignment-compatible harvest batch shape.
// The temporary mock data in src/data/mock-batches.ts follows this same shape,
// so replacing mock data with the real API later will be straightforward.
export type HarvestBatch = {
  _id: string;
  cropId: string;
  cropName: string;
  category: CropCategory;
  title: string;
  description: string;
  image: string;
  district: string;
  harvestDate: string;
  totalKg: number;
  availableKg: number;
  pricePerKg: number;
  minOrderKg: number;
  deliveryCharge: number;
  status: BatchStatus;
  operatorName: string;
  operatorEmail: string;
  farmName: string;
  createdAt: string;
};

// Sort values used in the URL query string (?sort=price-asc).
export type BatchSortOption =
  | "latest"
  | "price-asc"
  | "price-desc"
  | "harvest-asc";

// Filter, sort and pagination state read from the URL.
export type BatchQuery = {
  search: string;
  category: "" | CropCategory;
  district: string;
  sort: BatchSortOption;
  page: number;
};

// Shape a future GET /batches endpoint will return.
export type BatchListResult = {
  batches: HarvestBatch[];
  total: number;
  page: number;
  totalPages: number;
  perPage: number;
};
