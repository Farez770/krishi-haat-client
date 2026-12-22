"use client";

import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import {
  Alert,
  Button,
  FieldError,
  Form,
  Input,
  Label,
  ListBox,
  Select,
  Spinner,
  TextArea,
  TextField,
  toast,
} from "@heroui/react";
import { FaSeedling } from "react-icons/fa6";
import {
  FiPackage,
  FiPlus,
  FiRefreshCw,
  FiUploadCloud,
  FiX,
} from "react-icons/fi";
import { apiFetch } from "@/lib/api";
import { DISTRICTS } from "@/lib/districts";
import {
  ALLOWED_IMAGE_TYPES,
  uploadImage,
  validateImageFile,
} from "@/lib/upload-image";

type ActiveCrop = {
  _id: string;
  name: string;
  category: string;
  image: string;
  season: string;
  description?: string;
  isActive: boolean;
};

type BatchFormValues = {
  cropId: string;
  title: string;
  description: string;
  district: string;
  harvestDate: string;
  totalKg: string;
  pricePerKg: string;
  minOrderKg: string;
  deliveryCharge: string;
};

type BatchFormField = keyof BatchFormValues | "image";

const EMPTY_VALUES: BatchFormValues = {
  cropId: "",
  title: "",
  description: "",
  district: "",
  harvestDate: "",
  totalKg: "",
  pricePerKg: "",
  minOrderKg: "",
  deliveryCharge: "",
};

const EMPTY_TOUCHED: Record<BatchFormField, boolean> = {
  cropId: false,
  title: false,
  description: false,
  district: false,
  harvestDate: false,
  totalKg: false,
  pricePerKg: false,
  minOrderKg: false,
  deliveryCharge: false,
  image: false,
};

function parseNumber(value: string) {
  const trimmed = value.trim();
  if (!trimmed) return null;

  const number = Number(trimmed);
  return Number.isFinite(number) ? number : null;
}

function getErrors(
  values: BatchFormValues,
  hasImage: boolean,
  imageError: string,
) {
  const totalKg = parseNumber(values.totalKg);
  const pricePerKg = parseNumber(values.pricePerKg);
  const minOrderKg = parseNumber(values.minOrderKg);
  const deliveryCharge = parseNumber(values.deliveryCharge);

  let harvestDateError = "";
  if (!values.harvestDate) {
    harvestDateError = "Please choose a harvest date.";
  } else {
    const harvestDate = new Date(values.harvestDate);
    if (Number.isNaN(harvestDate.getTime())) {
      harvestDateError = "Please provide a valid harvest date.";
    } else if (harvestDate.getTime() <= Date.now()) {
      harvestDateError = "Harvest date must be in the future.";
    }
  }

  let minOrderKgError = "";
  if (!values.minOrderKg.trim()) {
    minOrderKgError = "Minimum order kg is required.";
  } else if (minOrderKg === null || minOrderKg <= 0) {
    minOrderKgError = "Minimum order kg must be greater than 0.";
  } else if (totalKg !== null && totalKg > 0 && minOrderKg > totalKg) {
    minOrderKgError = "Minimum order kg cannot be greater than total kg.";
  }

  let deliveryChargeError = "";
  if (!values.deliveryCharge.trim()) {
    deliveryChargeError = "Delivery charge is required.";
  } else if (deliveryCharge === null) {
    deliveryChargeError = "Please provide a valid delivery charge.";
  } else if (deliveryCharge < 0) {
    deliveryChargeError = "Delivery charge cannot be negative.";
  }

  return {
    cropId: values.cropId ? "" : "Please select an active crop.",
    title: values.title.trim() ? "" : "Batch title is required.",
    description: values.description.trim()
      ? ""
      : "Batch description is required.",
    image: imageError || (hasImage ? "" : "Please choose a batch image."),
    district: values.district ? "" : "Please select a district.",
    harvestDate: harvestDateError,
    totalKg: !values.totalKg.trim()
      ? "Total kg is required."
      : totalKg === null || totalKg <= 0
        ? "Total kg must be greater than 0."
        : "",
    pricePerKg: !values.pricePerKg.trim()
      ? "Price per kg is required."
      : pricePerKg === null || pricePerKg <= 0
        ? "Price per kg must be greater than 0."
        : "",
    minOrderKg: minOrderKgError,
    deliveryCharge: deliveryChargeError,
  };
}

type AddBatchFormProps = {
  operatorName?: string | null;
  operatorEmail?: string | null;
  farmName?: string | null;
};

export default function AddBatchForm({
  operatorName,
  operatorEmail,
  farmName,
}: AddBatchFormProps) {
  const [crops, setCrops] = useState<ActiveCrop[]>([]);
  const [loadingCrops, setLoadingCrops] = useState(true);
  const [cropsError, setCropsError] = useState<string | null>(null);
  const [values, setValues] = useState<BatchFormValues>(EMPTY_VALUES);
  const [touched, setTouched] =
    useState<Record<BatchFormField, boolean>>(EMPTY_TOUCHED);
  const [image, setImage] = useState<{
    name: string;
    preview: string;
    upload: () => Promise<string>;
  } | null>(null);
  const [imageError, setImageError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const submittingRef = useRef(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const errors = getErrors(values, Boolean(image), imageError);

  useEffect(() => {
    return () => {
      if (image) URL.revokeObjectURL(image.preview);
    };
  }, [image]);

  async function loadCrops() {
    setLoadingCrops(true);
    setCropsError(null);

    try {
      const data = await apiFetch<ActiveCrop[]>("/crops/active");
      setCrops(Array.isArray(data) ? data : []);
    } catch (caughtError) {
      setCropsError(
        caughtError instanceof Error && caughtError.message
          ? caughtError.message
          : "Could not load active crops.",
      );
    } finally {
      setLoadingCrops(false);
    }
  }

  useEffect(() => {
    let cancelled = false;

    async function loadInitialCrops() {
      try {
        const data = await apiFetch<ActiveCrop[]>("/crops/active");
        if (!cancelled) setCrops(Array.isArray(data) ? data : []);
      } catch (caughtError) {
        if (!cancelled) {
          setCropsError(
            caughtError instanceof Error && caughtError.message
              ? caughtError.message
              : "Could not load active crops.",
          );
        }
      } finally {
        if (!cancelled) setLoadingCrops(false);
      }
    }

    loadInitialCrops();

    return () => {
      cancelled = true;
    };
  }, []);

  function markTouched(field: BatchFormField) {
    setTouched((current) => ({ ...current, [field]: true }));
  }

  function updateField(field: keyof BatchFormValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  function handleImageChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0] ?? null;

    if (!file) {
      setImage(null);
      setImageError("");
      markTouched("image");
      return;
    }

    const validationError = validateImageFile(file);

    if (validationError) {
      setImage(null);
      setImageError(validationError);
      markTouched("image");
      event.target.value = "";
      return;
    }

    setImageError("");
    setImage({
      name: file.name,
      preview: URL.createObjectURL(file),
      upload: () => uploadImage(file),
    });
    markTouched("image");
  }

  function removeImage() {
    setImage(null);
    setImageError("");
    markTouched("image");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submittingRef.current) return;

    setTouched({
      cropId: true,
      title: true,
      description: true,
      district: true,
      harvestDate: true,
      totalKg: true,
      pricePerKg: true,
      minOrderKg: true,
      deliveryCharge: true,
      image: true,
    });

    if (!image || Object.values(getErrors(values, true, imageError)).some(Boolean)) {
      return;
    }

    submittingRef.current = true;
    setIsSubmitting(true);

    try {
      const imageUrl = await image.upload();
      await apiFetch("/batches", {
        method: "POST",
        body: JSON.stringify({
          cropId: values.cropId,
          title: values.title.trim(),
          description: values.description.trim(),
          image: imageUrl,
          district: values.district,
          harvestDate: values.harvestDate,
          totalKg: Number(values.totalKg),
          pricePerKg: Number(values.pricePerKg),
          minOrderKg: Number(values.minOrderKg),
          deliveryCharge: Number(values.deliveryCharge),
        }),
      });

      toast.success("Harvest batch created successfully.");
      setValues(EMPTY_VALUES);
      setTouched(EMPTY_TOUCHED);
      setImage(null);
      setImageError("");
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch (error) {
      toast.danger(
        error instanceof Error && error.message
          ? error.message
          : "Could not create the harvest batch. Please try again.",
      );
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  }

  if (loadingCrops) {
    return (
      <div className="rounded-2xl border border-green-900/10 bg-white p-6 shadow-sm sm:p-8">
        <div
          role="status"
          aria-live="polite"
          className="flex flex-col items-center justify-center gap-3 py-10 text-center"
        >
          <Spinner
            size="lg"
            color="current"
            className="text-green-700"
            aria-hidden
          />
          <p className="text-sm font-medium text-green-900">
            Loading active crops...
          </p>
        </div>
      </div>
    );
  }

  if (cropsError) {
    return (
      <div className="rounded-2xl border border-green-900/10 bg-white p-6 shadow-sm sm:p-8">
        <Alert status="danger" className="rounded-xl">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Title>Could not load active crops</Alert.Title>
            <Alert.Description>{cropsError}</Alert.Description>
          </Alert.Content>
        </Alert>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={loadCrops}
          className="mt-4 rounded-lg border-green-300 text-green-800"
        >
          <FiRefreshCw aria-hidden />
          Try Again
        </Button>
      </div>
    );
  }

  if (crops.length === 0) {
    return (
      <div className="rounded-2xl border border-green-900/10 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col items-center rounded-xl border border-dashed border-green-300 bg-green-50/60 px-4 py-10 text-center">
          <span className="grid size-12 place-items-center rounded-2xl bg-green-100 text-green-800">
            <FaSeedling className="size-5" aria-hidden />
          </span>
          <h2 className="mt-3 text-base font-semibold text-green-950">
            No active crops available
          </h2>
          <p className="mt-1 max-w-md text-sm leading-6 text-gray-500">
            Ask an admin to add or activate a crop before creating a harvest
            batch.
          </p>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={loadCrops}
            className="mt-4 rounded-lg border-green-300 text-green-800"
          >
            <FiRefreshCw aria-hidden />
            Refresh list
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-green-900/10 bg-white p-6 shadow-sm sm:p-8">
      <div className="mb-6 flex items-start gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-green-100 text-green-800">
          <FiPackage className="size-5" aria-hidden />
        </span>
        <div>
          <h2 className="text-lg font-semibold text-green-950">
            Batch details
          </h2>
          <p className="mt-1 text-sm leading-6 text-gray-500">
            Choose an active crop and describe the harvest buyers can
            pre-order.
          </p>
        </div>
      </div>

      <Form
        validationBehavior="aria"
        onSubmit={handleSubmit}
        className="grid gap-5 sm:grid-cols-2"
      >
        <TextField isReadOnly fullWidth value={operatorName || "Not provided"}>
          <Label>Operator name</Label>
          <Input />
        </TextField>
        <TextField isReadOnly fullWidth value={operatorEmail || "Not provided"}>
          <Label>Operator email</Label>
          <Input />
        </TextField>
        <TextField
          isReadOnly
          fullWidth
          value={farmName || "Not provided"}
          className="sm:col-span-2"
        >
          <Label>Farm name</Label>
          <Input />
        </TextField>
        <Select
          name="cropId"
          isRequired
          isDisabled={isSubmitting}
          fullWidth
          placeholder="Select an active crop"
          value={values.cropId || null}
          isInvalid={Boolean(touched.cropId && errors.cropId)}
          onChange={(key) => {
            updateField("cropId", key ? String(key) : "");
            markTouched("cropId");
          }}
          className="sm:col-span-2"
        >
          <Label>Crop</Label>
          <Select.Trigger onBlur={() => markTouched("cropId")}>
            <Select.Value />
            <Select.Indicator />
          </Select.Trigger>
          <Select.Popover>
            <ListBox>
              {crops.map((crop) => (
                <ListBox.Item
                  key={crop._id}
                  id={crop._id}
                  textValue={crop.name}
                >
                  {crop.name}
                  <ListBox.ItemIndicator />
                </ListBox.Item>
              ))}
            </ListBox>
          </Select.Popover>
          <FieldError>{errors.cropId}</FieldError>
        </Select>

        <TextField
          name="title"
          isRequired
          isDisabled={isSubmitting}
          fullWidth
          isInvalid={Boolean(touched.title && errors.title)}
          className="sm:col-span-2"
        >
          <Label>Title</Label>
          <Input
            placeholder="e.g. Rajshahi Himsagar Mango, early harvest"
            value={values.title}
            onChange={(event) => updateField("title", event.target.value)}
            onBlur={() => markTouched("title")}
          />
          <FieldError>{errors.title}</FieldError>
        </TextField>

        <TextField
          name="description"
          isRequired
          isDisabled={isSubmitting}
          fullWidth
          isInvalid={Boolean(touched.description && errors.description)}
          className="sm:col-span-2"
        >
          <Label>Description</Label>
          <TextArea
            rows={3}
            placeholder="Farm, quality, and packing details."
            value={values.description}
            onChange={(event) =>
              updateField("description", event.target.value)
            }
            onBlur={() => markTouched("description")}
          />
          <FieldError>{errors.description}</FieldError>
        </TextField>

        <div className="sm:col-span-2">
          <Label
            htmlFor="batchImage"
            className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-green-300 bg-green-50/60 px-4 py-6 text-center transition hover:border-green-500 hover:bg-green-50"
          >
            <span className="grid size-10 place-items-center rounded-xl bg-white text-green-700 shadow-sm">
              <FiUploadCloud className="size-5" aria-hidden />
            </span>
            <span className="text-sm font-semibold text-green-950">
              {image ? "Replace batch image" : "Choose a batch image"}
              <span className="ms-0.5 text-red-600" aria-hidden>
                *
              </span>
            </span>
            <span className="text-xs font-normal text-gray-500">
              JPG, PNG, or WebP up to 5 MB
            </span>
          </Label>
          <input
            ref={fileInputRef}
            id="batchImage"
            name="image"
            disabled={isSubmitting}
            type="file"
            accept={ALLOWED_IMAGE_TYPES.join(",")}
            className="sr-only"
            aria-invalid={Boolean(touched.image && errors.image)}
            aria-describedby={
              touched.image && errors.image ? "batch-image-error" : undefined
            }
            onChange={handleImageChange}
          />

          {image ? (
            <div className="mt-3 flex items-center gap-3 rounded-xl border border-green-200 bg-green-50/60 p-3">
              {/* Local object URL preview follows the crop image picker. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={image.preview}
                alt="Selected batch image preview"
                width={64}
                height={64}
                className="size-16 shrink-0 rounded-lg border border-green-200 object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-green-950">
                  {image.name}
                </p>
                <p className="mt-0.5 text-xs leading-5 text-gray-500">
                  Selected image
                </p>
              </div>
              <Button
                type="button"
                isDisabled={isSubmitting}
                isIconOnly
                size="sm"
                variant="ghost"
                aria-label="Remove selected image"
                onPress={removeImage}
                className="size-9 shrink-0 rounded-lg border border-red-200 bg-white text-red-600"
              >
                <FiX aria-hidden />
              </Button>
            </div>
          ) : null}

          {touched.image && errors.image ? (
            <p
              id="batch-image-error"
              role="alert"
              className="mt-1 px-1 text-xs font-medium text-red-600"
            >
              {errors.image}
            </p>
          ) : null}
        </div>

        <Select
          name="district"
          isRequired
          isDisabled={isSubmitting}
          fullWidth
          placeholder="Select a district"
          value={values.district || null}
          isInvalid={Boolean(touched.district && errors.district)}
          onChange={(key) => {
            updateField("district", key ? String(key) : "");
            markTouched("district");
          }}
        >
          <Label>District</Label>
          <Select.Trigger onBlur={() => markTouched("district")}>
            <Select.Value />
            <Select.Indicator />
          </Select.Trigger>
          <Select.Popover>
            <ListBox>
              {DISTRICTS.map((district) => (
                <ListBox.Item
                  key={district}
                  id={district}
                  textValue={district}
                >
                  {district}
                  <ListBox.ItemIndicator />
                </ListBox.Item>
              ))}
            </ListBox>
          </Select.Popover>
          <FieldError>{errors.district}</FieldError>
        </Select>

        <TextField
          name="harvestDate"
          isRequired
          isDisabled={isSubmitting}
          fullWidth
          isInvalid={Boolean(touched.harvestDate && errors.harvestDate)}
        >
          <Label>Harvest date</Label>
          <Input
            type="date"
            value={values.harvestDate}
            onChange={(event) =>
              updateField("harvestDate", event.target.value)
            }
            onBlur={() => markTouched("harvestDate")}
          />
          <FieldError>{errors.harvestDate}</FieldError>
        </TextField>

        <TextField
          name="totalKg"
          isRequired
          isDisabled={isSubmitting}
          fullWidth
          isInvalid={Boolean(touched.totalKg && errors.totalKg)}
        >
          <Label>Total kg</Label>
          <Input
            type="number"
            min="0"
            step="0.01"
            inputMode="decimal"
            placeholder="e.g. 100"
            value={values.totalKg}
            onChange={(event) => updateField("totalKg", event.target.value)}
            onBlur={() => markTouched("totalKg")}
          />
          <FieldError>{errors.totalKg}</FieldError>
        </TextField>

        <TextField
          name="pricePerKg"
          isRequired
          isDisabled={isSubmitting}
          fullWidth
          isInvalid={Boolean(touched.pricePerKg && errors.pricePerKg)}
        >
          <Label>Price per kg (BDT)</Label>
          <Input
            type="number"
            min="0"
            step="0.01"
            inputMode="decimal"
            placeholder="e.g. 120"
            value={values.pricePerKg}
            onChange={(event) => updateField("pricePerKg", event.target.value)}
            onBlur={() => markTouched("pricePerKg")}
          />
          <FieldError>{errors.pricePerKg}</FieldError>
        </TextField>

        <TextField
          name="minOrderKg"
          isRequired
          isDisabled={isSubmitting}
          fullWidth
          isInvalid={Boolean(touched.minOrderKg && errors.minOrderKg)}
        >
          <Label>Minimum order (kg)</Label>
          <Input
            type="number"
            min="0"
            step="0.01"
            inputMode="decimal"
            placeholder="e.g. 5"
            value={values.minOrderKg}
            onChange={(event) => updateField("minOrderKg", event.target.value)}
            onBlur={() => markTouched("minOrderKg")}
          />
          <FieldError>{errors.minOrderKg}</FieldError>
        </TextField>

        <TextField
          name="deliveryCharge"
          isRequired
          isDisabled={isSubmitting}
          fullWidth
          isInvalid={Boolean(
            touched.deliveryCharge && errors.deliveryCharge,
          )}
        >
          <Label>Delivery charge (BDT)</Label>
          <Input
            type="number"
            min="0"
            step="0.01"
            inputMode="decimal"
            placeholder="e.g. 80"
            value={values.deliveryCharge}
            onChange={(event) =>
              updateField("deliveryCharge", event.target.value)
            }
            onBlur={() => markTouched("deliveryCharge")}
          />
          <FieldError>{errors.deliveryCharge}</FieldError>
        </TextField>

        <div className="mt-1 flex justify-end border-t border-green-900/10 pt-5 sm:col-span-2">
          <Button
            type="submit"
            isDisabled={isSubmitting}
            aria-busy={isSubmitting}
            className="h-11 w-full bg-green-800 text-white sm:w-auto"
          >
            {isSubmitting ? (
              <>
                <Spinner size="sm" color="current" aria-hidden />
                Creating batch...
              </>
            ) : (
              <>
                <FiPlus aria-hidden />
                Create Batch
              </>
            )}
          </Button>
        </div>
      </Form>
    </div>
  );
}
