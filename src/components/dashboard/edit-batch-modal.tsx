"use client";

import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import {
  Button, FieldError, Form, Input, Label, ListBox, Modal, Select,
  Spinner, TextArea, TextField, toast,
} from "@heroui/react";
import { FiEdit2, FiUploadCloud, FiX } from "react-icons/fi";
import { apiFetch } from "@/lib/api";
import { DISTRICTS } from "@/lib/districts";
import { ALLOWED_IMAGE_TYPES, uploadImage, validateImageFile } from "@/lib/upload-image";
import type { HarvestBatch } from "@/types/batch";

const numberFields = [
  { name: "totalKg", label: "Total stock (kg)" },
  { name: "pricePerKg", label: "Price per kg (BDT)" },
  { name: "minOrderKg", label: "Minimum order (kg)" },
  { name: "deliveryCharge", label: "Delivery charge (BDT)" },
] as const;

type EditBatchModalProps = {
  batch: HarvestBatch;
  canUploadImage: boolean;
  onClose: () => void;
  onUpdated: () => void;
};

export default function EditBatchModal({ batch, canUploadImage, onClose, onUpdated }: EditBatchModalProps) {
  const originalDate = batch.harvestDate.slice(0, 10);
  const soldKg = batch.totalKg - batch.availableKg;
  const [values, setValues] = useState({
    title: batch.title,
    description: batch.description,
    district: batch.district,
    harvestDate: originalDate,
    totalKg: String(batch.totalKg),
    pricePerKg: String(batch.pricePerKg),
    minOrderKg: String(batch.minOrderKg),
    deliveryCharge: String(batch.deliveryCharge),
  });
  const [errors, setErrors] = useState<Partial<Record<keyof typeof values | "form", string>>>({});
  const [imageError, setImageError] = useState("");
  const [replacement, setReplacement] = useState<{ file: File; preview: string } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);
  const submitting = useRef(false);

  useEffect(() => {
    return () => {
      if (replacement) URL.revokeObjectURL(replacement.preview);
    };
  }, [replacement]);

  function updateField(field: keyof typeof values, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined, form: undefined }));
  }

  function selectImage(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    const validationError = validateImageFile(file);
    setImageError(validationError ?? "");
    setErrors((current) => ({ ...current, form: undefined }));
    if (validationError) {
      if (fileInput.current) fileInput.current.value = "";
      return;
    }

    setReplacement({ file, preview: URL.createObjectURL(file) });
  }

  function clearReplacement() {
    setReplacement(null);
    setImageError("");
    if (fileInput.current) fileInput.current.value = "";
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current || batch.status !== "open") return;

    const nextErrors: typeof errors = {};
    if (!values.title.trim()) nextErrors.title = "Batch title is required.";
    if (!values.description.trim()) nextErrors.description = "Batch description is required.";
    if (!DISTRICTS.some((district) => district === values.district)) {
      nextErrors.district = "Please select a district.";
    }
    if (
      !values.harvestDate ||
      (values.harvestDate !== originalDate &&
        !(new Date(values.harvestDate).getTime() > Date.now()))
    ) {
      nextErrors.harvestDate = "Choose a future harvest date.";
    }

    for (const { name } of numberFields) {
      const number = Number(values[name]);
      if (!values[name].trim() || !Number.isFinite(number)) {
        nextErrors[name] = "Enter a valid number.";
      } else if (name === "deliveryCharge" ? number < 0 : number <= 0) {
        nextErrors[name] = name === "deliveryCharge" ? "Enter zero or more." : "Enter a number greater than zero.";
      }
    }
    const totalKg = Number(values.totalKg);
    const minOrderKg = Number(values.minOrderKg);
    if (!nextErrors.totalKg && totalKg < soldKg) {
      nextErrors.totalKg = "Total stock cannot be below the stock already sold.";
    }
    if (!nextErrors.minOrderKg && !nextErrors.totalKg && minOrderKg > totalKg) {
      nextErrors.minOrderKg = "Minimum order cannot exceed total stock.";
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length || imageError) return;

    const editableValues = {
      title: values.title.trim(),
      description: values.description.trim(),
      district: values.district,
      harvestDate: values.harvestDate,
      totalKg,
      pricePerKg: Number(values.pricePerKg),
      minOrderKg,
      deliveryCharge: Number(values.deliveryCharge),
    };
    const changes = Object.fromEntries(
      (Object.keys(editableValues) as (keyof typeof editableValues)[])
        .filter((field) => editableValues[field] !== (field === "harvestDate" ? originalDate : batch[field]))
        .map((field) => [field, editableValues[field]]),
    );
    if (!Object.keys(changes).length && !replacement) {
      setErrors({ form: "Change at least one field before saving." });
      return;
    }

    submitting.current = true;
    setIsSubmitting(true);
    try {
      if (replacement) changes.image = await uploadImage(replacement.file);
      await apiFetch(`/batches/${batch._id}`, {
        method: "PATCH",
        body: JSON.stringify(changes),
      });
      toast.success("Harvest batch updated successfully.");
      onClose();
      onUpdated();
    } catch (error) {
      toast.danger(error instanceof Error && error.message ? error.message : "Could not update the harvest batch.");
    } finally {
      submitting.current = false;
      setIsSubmitting(false);
    }
  }

  return (
    <Modal>
      <Modal.Backdrop
        isOpen
        onOpenChange={(open) => { if (!open && !submitting.current) onClose(); }}
        isDismissable={!isSubmitting}
        isKeyboardDismissDisabled={isSubmitting}
        variant="blur"
      >
        <Modal.Container size="lg" placement="center" scroll="inside">
          <Modal.Dialog className="max-h-[calc(100dvh-2rem)] sm:max-w-xl">
            <Modal.CloseTrigger isDisabled={isSubmitting} />
            <Modal.Header>
              <Modal.Icon className="bg-green-100 text-green-800"><FiEdit2 aria-hidden /></Modal.Icon>
              <Modal.Heading>Edit harvest batch</Modal.Heading>
              <p className="text-sm text-gray-600">Crop: {batch.cropName}</p>
            </Modal.Header>
            <Modal.Body>
              <Form id="edit-batch-form" validationBehavior="aria" onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
                <TextField name="title" value={values.title} onChange={(value) => updateField("title", value)} isRequired isDisabled={isSubmitting} isInvalid={Boolean(errors.title)} className="sm:col-span-2">
                  <Label>Title</Label>
                  <Input />
                  <FieldError>{errors.title}</FieldError>
                </TextField>
                <TextField name="description" value={values.description} onChange={(value) => updateField("description", value)} isRequired isDisabled={isSubmitting} isInvalid={Boolean(errors.description)} className="sm:col-span-2">
                  <Label>Description</Label>
                  <TextArea rows={3} />
                  <FieldError>{errors.description}</FieldError>
                </TextField>
                <Select name="district" value={values.district} onChange={(key) => updateField("district", key ? String(key) : "")} isRequired isDisabled={isSubmitting} isInvalid={Boolean(errors.district)}>
                  <Label>District</Label>
                  <Select.Trigger><Select.Value /><Select.Indicator /></Select.Trigger>
                  <Select.Popover>
                    <ListBox>
                      {DISTRICTS.map((district) => (
                        <ListBox.Item key={district} id={district}>{district}<ListBox.ItemIndicator /></ListBox.Item>
                      ))}
                    </ListBox>
                  </Select.Popover>
                  <FieldError>{errors.district}</FieldError>
                </Select>
                <TextField name="harvestDate" isRequired isDisabled={isSubmitting} isInvalid={Boolean(errors.harvestDate)}>
                  <Label>Harvest date</Label>
                  <Input type="date" value={values.harvestDate} onChange={(event) => updateField("harvestDate", event.target.value)} />
                  <FieldError>{errors.harvestDate}</FieldError>
                </TextField>
                {numberFields.map(({ name, label }) => (
                  <TextField key={name} name={name} isRequired isDisabled={isSubmitting} isInvalid={Boolean(errors[name])}>
                    <Label>{label}</Label>
                    <Input type="number" step="any" inputMode="decimal" value={values[name]} onChange={(event) => updateField(name, event.target.value)} />
                    {name === "totalKg" && <p className="text-xs text-gray-600">{soldKg.toLocaleString("en-BD")} kg already sold</p>}
                    <FieldError>{errors[name]}</FieldError>
                  </TextField>
                ))}
                <div className="space-y-2 sm:col-span-2">
                  <div className="flex items-center gap-3 rounded-xl border border-green-900/10 p-3">
                    {/* Remote and local object URL previews follow the crop editor. */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={replacement?.preview ?? batch.image} alt={replacement ? "Replacement batch image" : "Current batch image"} width={64} height={64} className="size-16 shrink-0 rounded-lg object-cover" />
                    <p className="min-w-0 flex-1 truncate text-sm text-green-950">{replacement?.file.name ?? "Current batch image"}</p>
                    {(replacement || imageError) && (
                      <Button type="button" isIconOnly variant="ghost" size="sm" onPress={clearReplacement} isDisabled={isSubmitting} aria-label="Keep current image">
                        <FiX aria-hidden />
                      </Button>
                    )}
                  </div>
                  {canUploadImage ? (
                    <>
                      <label htmlFor="edit-batch-image" className="inline-flex items-center gap-2 text-sm font-semibold text-green-800">
                        <FiUploadCloud aria-hidden /> Replace image (optional)
                      </label>
                      <input ref={fileInput} id="edit-batch-image" type="file" accept={ALLOWED_IMAGE_TYPES.join(",")} onChange={selectImage} disabled={isSubmitting} aria-invalid={Boolean(imageError)} aria-describedby={imageError ? "edit-batch-image-error" : undefined} className="block w-full text-sm text-gray-600" />
                    </>
                  ) : (
                    <p className="text-sm text-gray-600">Image replacement requires a verified operator account.</p>
                  )}
                  {imageError && <p id="edit-batch-image-error" role="alert" className="text-sm text-red-700">{imageError}</p>}
                </div>
                {errors.form && <p role="alert" className="text-sm text-red-700 sm:col-span-2">{errors.form}</p>}
              </Form>
            </Modal.Body>
            <Modal.Footer>
              <Button type="button" variant="outline" onPress={onClose} isDisabled={isSubmitting}>Cancel</Button>
              <Button type="submit" form="edit-batch-form" isDisabled={isSubmitting} aria-busy={isSubmitting} className="bg-green-800 text-white">
                {isSubmitting ? <><Spinner size="sm" color="current" aria-hidden /> Saving...</> : "Save changes"}
              </Button>
            </Modal.Footer>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
}
