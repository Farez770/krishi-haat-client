import type { CropCategory } from "@/lib/crop-categories";

// Matches the Batch status enum from the assignment specification.
export type BatchStatus = "open" | "dispatched" | "delivered" | "cancelled";

// Harvest batch shape for authenticated operator management.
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

export type PublicHarvestBatch = Omit<HarvestBatch, "operatorEmail">;

// Public GET /batches response.
export type BatchListResult = {
  batches: PublicHarvestBatch[];
  total: number;
  page: number;
  totalPages: number;
  perPage: number;
};
