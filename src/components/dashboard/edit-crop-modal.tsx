"use client";

import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import {
  Button,
  FieldError,
  Form,
  Input,
  Label,
  ListBox,
  Modal,
  Select,
  TextArea,
  TextField,
  toast,
} from "@heroui/react";
import {
  FiEdit2,
  FiImage,
  FiInfo,
  FiLoader,
  FiUploadCloud,
  FiX,
} from "react-icons/fi";
import { apiFetch } from "@/lib/api";
import { CROP_CATEGORIES } from "@/lib/crop-categories";
import { uploadImage, validateImageFile } from "@/lib/upload-image";

type EditableCrop = {
  _id: string;
  name: string;
  category: string;
  image: string;
  season: string;
  description?: string;
};

type EditCropModalProps = {
  crop: EditableCrop;
  onClose: () => void;
  onUpdated: () => void | Promise<void>;
};

type CropFormValues = {
  name: string;
  category: string;
  season: string;
  description: string;
};

type CropFormField = keyof CropFormValues | "image";

const EMPTY_TOUCHED: Record<CropFormField, boolean> = {
  name: false,
  category: false,
  season: false,
  description: false,
  image: false,
};

function getErrors(
  values: CropFormValues,
  imageError: string,
) {
  return {
    name: values.name.trim() ? "" : "Crop name is required.",
    category: values.category ? "" : "Please select a crop category.",
    season: values.season.trim() ? "" : "Season is required.",
    description: values.description.trim() ? "" : "Description is required.",
    image: imageError,
  };
}

export default function EditCropModal({
  crop,
  onClose,
  onUpdated,
}: EditCropModalProps) {
  const [values, setValues] = useState<CropFormValues>(() => ({
    name: crop.name,
    category: crop.category,
    season: crop.season,
    description: crop.description ?? "",
  }));
  const [touched, setTouched] =
    useState<Record<CropFormField, boolean>>(EMPTY_TOUCHED);
  const [newImageFile, setNewImageFile] = useState<File | null>(null);
  const [newImagePreview, setNewImagePreview] = useState<string | null>(null);
  const [imageError, setImageError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const submittingRef = useRef(false);

  const errors = getErrors(values, imageError);

  // Release the browser object URL when the preview changes or the modal unmounts.
  useEffect(() => {
    return () => {
      if (newImagePreview) URL.revokeObjectURL(newImagePreview);
    };
  }, [newImagePreview]);

  function handleOpenChange(open: boolean) {
    // Do not dismiss the modal while the image/crop request is running.
    if (!open && isSubmitting) return;
    if (!open) onClose();
  }

  function markTouched(field: CropFormField) {
    setTouched((current) => ({ ...current, [field]: true }));
  }

  function updateField(field: keyof CropFormValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  function handleImageChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0] ?? null;

    if (!file) {
      setNewImageFile(null);
      setNewImagePreview(null);
      setImageError("");
      markTouched("image");
      return;
    }

    const validationError = validateImageFile(file);

    if (validationError) {
      setNewImageFile(null);
      setNewImagePreview(null);
      setImageError(validationError);
      markTouched("image");
      event.target.value = "";
      return;
    }

    setImageError("");
    setNewImageFile(file);
    setNewImagePreview(URL.createObjectURL(file));
    markTouched("image");
  }

  function removeNewImage() {
    setNewImageFile(null);
    setNewImagePreview(null);
    setImageError("");
    markTouched("image");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (submittingRef.current) return;

    // Show every inline error if the form is submitted by pressing Enter.
    setTouched({
      name: true,
      category: true,
      season: true,
      description: true,
      image: true,
    });

    if (Object.values(errors).some(Boolean)) return;

    submittingRef.current = true;
    setIsSubmitting(true);

    try {
      // Upload a new image only when the admin selected one. Otherwise the
      // existing image URL stays unchanged on the crop.
      const imageUrl = newImageFile ? await uploadImage(newImageFile) : null;

      await apiFetch<{ message?: string }>(`/crops/${crop._id}`, {
        method: "PATCH",
        body: JSON.stringify({
          name: values.name.trim(),
          category: values.category,
          season: values.season.trim(),
          description: values.description.trim(),
          ...(imageUrl ? { image: imageUrl } : {}),
        }),
      });

      toast.success("Crop updated successfully.");
      onClose();
      await onUpdated();
    } catch (caughtError) {
      toast.danger(
        caughtError instanceof Error && caughtError.message
          ? caughtError.message
          : "Could not update the crop. Please try again.",
      );
      // Keep the modal open with the current values and image preview.
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  }

  return (
    <Modal>
      <Modal.Backdrop
        isOpen
        onOpenChange={handleOpenChange}
        isDismissable={!isSubmitting}
        isKeyboardDismissDisabled={isSubmitting}
        variant="blur"
      >
        <Modal.Container size="lg" placement="center" scroll="inside">
          <Modal.Dialog className="max-h-[calc(100dvh-2rem)] sm:max-w-xl">
            <Modal.CloseTrigger isDisabled={isSubmitting} />

            <Modal.Header>
              <Modal.Icon className="bg-green-100 text-green-800">
                <FiEdit2 className="size-5" aria-hidden />
              </Modal.Icon>
              <Modal.Heading>Edit crop</Modal.Heading>
              <p className="text-sm leading-6 text-gray-500">
                Update the crop details below. Choose a new image only if you
                want to replace the current one.
              </p>
            </Modal.Header>

            <Modal.Body className="min-h-0">
              <Form
                id="edit-crop-form"
                ref={(node) => {
                  // Use our own inline validation messages instead of the
                  // browser's native required-field popups.
                  if (node) node.noValidate = true;
                }}
                onSubmit={handleSubmit}
                className="grid gap-4 sm:grid-cols-2"
              >
                <TextField
                  name="name"
                  isRequired
                  fullWidth
                  isDisabled={isSubmitting}
                  isInvalid={Boolean(touched.name && errors.name)}
                  className="sm:col-span-2"
                >
                  <Label>Crop name</Label>
                  <Input
                    placeholder="e.g. Himsagar Mango"
                    value={values.name}
                    onChange={(event) => updateField("name", event.target.value)}
                    onBlur={() => markTouched("name")}
                  />
                  <FieldError>{errors.name}</FieldError>
                </TextField>

                <Select
                  name="category"
                  isRequired
                  fullWidth
                  isDisabled={isSubmitting}
                  placeholder="Select a category"
                  value={values.category || null}
                  isInvalid={Boolean(touched.category && errors.category)}
                  onChange={(key) => {
                    updateField("category", key ? String(key) : "");
                    markTouched("category");
                  }}
                >
                  <Label>Category</Label>
                  <Select.Trigger onBlur={() => markTouched("category")}>
                    <Select.Value />
                    <Select.Indicator />
                  </Select.Trigger>
                  <Select.Popover>
                    <ListBox>
                      {CROP_CATEGORIES.map((category) => (
                        <ListBox.Item
                          key={category}
                          id={category}
                          textValue={category}
                        >
                          {category}
                          <ListBox.ItemIndicator />
                        </ListBox.Item>
                      ))}
                    </ListBox>
                  </Select.Popover>
                  <FieldError>{errors.category}</FieldError>
                </Select>

                <TextField
                  name="season"
                  isRequired
                  fullWidth
                  isDisabled={isSubmitting}
                  isInvalid={Boolean(touched.season && errors.season)}
                >
                  <Label>Season</Label>
                  <Input
                    placeholder="e.g. May to July"
                    value={values.season}
                    onChange={(event) =>
                      updateField("season", event.target.value)
                    }
                    onBlur={() => markTouched("season")}
                  />
                  <FieldError>{errors.season}</FieldError>
                </TextField>

                <div className="sm:col-span-2">
                  <Label
                    htmlFor="editCropImage"
                    className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-green-300 bg-green-50/60 px-4 py-6 text-center transition hover:border-green-500 hover:bg-green-50"
                  >
                    <span className="grid size-10 place-items-center rounded-xl bg-white text-green-700 shadow-sm">
                      <FiUploadCloud className="size-5" aria-hidden />
                    </span>
                    <span className="text-sm font-semibold text-green-950">
                      Choose a new crop image (optional)
                    </span>
                    <span className="text-xs font-normal text-gray-500">
                      JPG, PNG, or WebP up to 5 MB
                    </span>
                  </Label>
                  <input
                    ref={fileInputRef}
                    id="editCropImage"
                    name="image"
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    disabled={isSubmitting}
                    className="sr-only"
                    onChange={handleImageChange}
                  />

                  <div className="mt-3 flex items-center gap-3 rounded-xl border border-green-200 bg-green-50/60 p-3">
                    {/* Show the new local preview when selected, otherwise the current crop image. */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={newImagePreview ?? crop.image}
                      alt={
                        newImageFile ? "Selected crop preview" : crop.name
                      }
                      width={64}
                      height={64}
                      className="size-16 shrink-0 rounded-lg border border-green-200 bg-white object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="flex items-center gap-1.5 truncate text-sm font-semibold text-green-950">
                        <FiImage className="size-4 shrink-0" aria-hidden />
                        {newImageFile?.name || "Current crop image"}
                      </p>
                      <p className="mt-0.5 text-xs leading-5 text-gray-500">
                        {isSubmitting
                          ? newImageFile
                            ? "Uploading image and saving changes..."
                            : "Saving changes..."
                          : newImageFile
                            ? "New image ready to upload."
                            : "The current image will be kept unless you choose a new one."}
                      </p>
                    </div>
                    {newImageFile ? (
                      <Button
                        type="button"
                        isIconOnly
                        size="sm"
                        variant="ghost"
                        isDisabled={isSubmitting}
                        aria-label="Remove new image"
                        onPress={removeNewImage}
                        className="size-9 shrink-0 rounded-lg border border-red-200 bg-white text-red-600"
                      >
                        <FiX aria-hidden />
                      </Button>
                    ) : null}
                  </div>

                  {touched.image && errors.image ? (
                    <p
                      role="alert"
                      className="mt-1 px-1 text-xs font-medium text-red-600"
                    >
                      {errors.image}
                    </p>
                  ) : null}
                </div>

                <TextField
                  name="description"
                  isRequired
                  fullWidth
                  isDisabled={isSubmitting}
                  isInvalid={Boolean(touched.description && errors.description)}
                  className="sm:col-span-2"
                >
                  <Label>Description</Label>
                  <TextArea
                    rows={3}
                    placeholder="Short description of the crop and its harvest."
                    value={values.description}
                    onChange={(event) =>
                      updateField("description", event.target.value)
                    }
                    onBlur={() => markTouched("description")}
                  />
                  <FieldError>{errors.description}</FieldError>
                </TextField>
              </Form>
            </Modal.Body>

            <Modal.Footer className="flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="flex items-start gap-1.5 text-xs leading-5 text-gray-500">
                <FiInfo className="mt-0.5 size-3.5 shrink-0" aria-hidden />
                Changes are saved right away. The current image stays unless a
                new one is selected.
              </p>

              <div className="flex flex-col gap-2 sm:flex-row">
                <Button
                  slot="close"
                  variant="secondary"
                  isDisabled={isSubmitting}
                  className="w-full rounded-xl sm:w-auto"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  form="edit-crop-form"
                  isDisabled={isSubmitting}
                  aria-busy={isSubmitting}
                  className="w-full rounded-xl bg-green-800 text-white sm:w-auto"
                >
                  {isSubmitting ? (
                    <>
                      <FiLoader className="animate-spin" aria-hidden />
                      Saving...
                    </>
                  ) : (
                    <>
                      <FiEdit2 aria-hidden />
                      Save Changes
                    </>
                  )}
                </Button>
              </div>
            </Modal.Footer>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
}
