"use client";

import { useRef, useState } from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Button, FieldError, Form, Input, Label, ListBox, Select, Spinner, TextArea, TextField, toast } from "@heroui/react";
import { FiSave, FiUser } from "react-icons/fi";
import ProfilePhotoPicker from "@/components/profile-photo-picker";
import { authClient } from "@/lib/auth-client";
import type { AppUser } from "@/lib/auth-server";
import { DISTRICTS, isDistrict } from "@/lib/districts";
import { fetchJwtToken } from "@/lib/jwt-cookie";
import { uploadImage } from "@/lib/upload-image";

export default function ProfileForm({ user }: { user: AppUser }) {
  const router = useRouter();
  const operator = user.role === "operator";
  const [district, setDistrict] = useState(isDistrict(user.district ?? "") ? user.district ?? "" : "");
  const [photo, setPhoto] = useState<File | null>(null);
  const [image, setImage] = useState(user.image);
  const [photoVersion, setPhotoVersion] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const submitting = useRef(false);

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;
    const fields = new FormData(event.currentTarget);
    const name = String(fields.get("name") ?? "").trim();
    const phone = String(fields.get("phone") ?? "").trim();
    const address = String(fields.get("address") ?? "").trim();
    const farmName = String(fields.get("farmName") ?? "").trim();
    const nextErrors: Record<string, string> = {};
    if (!name) nextErrors.name = "Name is required.";
    if (phone && !/^(?:\+?88)?01[3-9]\d{8}$/.test(phone.replace(/[ -]/g, ""))) {
      nextErrors.phone = "Enter a valid Bangladeshi mobile number.";
    }
    if (operator && !farmName) nextErrors.farmName = "Farm or group name is required.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    submitting.current = true;
    setSaving(true);
    try {
      const uploaded = photo ? await uploadImage(photo, "profile") : undefined;
      const changes = { name, phone, district, address, ...(operator ? { farmName } : {}), ...(uploaded ? { image: uploaded } : {}) };
      const { error } = await authClient.updateUser(changes);
      if (error) throw new Error(error.message || "Could not save your profile.");
      if (uploaded) {
        setImage(uploaded);
        setPhoto(null);
        setPhotoVersion((current) => current + 1);
      }
      const token = await fetchJwtToken();
      router.refresh();
      if (token) toast.success("Profile updated successfully.");
      else toast.warning("Profile saved. The navbar photo will refresh when your session does.");
    } catch (error) {
      toast.danger(error instanceof Error ? error.message : "Could not save your profile.");
    } finally {
      submitting.current = false;
      setSaving(false);
    }
  }

  return (
    <section className="mx-auto max-w-3xl space-y-5">
      <h1 className="flex items-center gap-2 text-2xl font-bold tracking-tight text-green-950 sm:text-3xl"><FiUser aria-hidden /> My Profile</h1>
      <Form onSubmit={save} validationBehavior="aria" className="grid gap-5 rounded-2xl border border-green-200 bg-white p-4 text-green-950 sm:grid-cols-2 sm:p-7">
        <div className="sm:col-span-2">
          <ProfilePhotoPicker key={photoVersion} centered name={user.name} image={image} disabled={saving} onChange={setPhoto} />
        </div>
        <TextField name="name" defaultValue={user.name ?? ""} isRequired isDisabled={saving} isInvalid={Boolean(errors.name)}>
          <Label>Full name</Label><Input autoComplete="name" /><FieldError>{errors.name}</FieldError>
        </TextField>
        <TextField isReadOnly value={user.email ?? ""}><Label>Email</Label><Input /></TextField>
        <TextField isReadOnly value={operator ? "Operator" : user.role === "admin" ? "Admin" : "User"}><Label>Role</Label><Input /></TextField>
        <TextField isReadOnly value={user.isVerified ? "Verified" : operator ? "Pending verification" : "Not verified"}><Label>Verification status</Label><Input /></TextField>
        <TextField name="phone" defaultValue={user.phone ?? ""} isDisabled={saving} isInvalid={Boolean(errors.phone)}>
          <Label>Phone</Label><Input type="tel" autoComplete="tel" /><FieldError>{errors.phone}</FieldError>
        </TextField>
        <Select value={district} onChange={(key) => setDistrict(key ? String(key) : "")} isDisabled={saving} placeholder="Select your district">
          <Label>District</Label>
          <Select.Trigger><Select.Value /><Select.Indicator /></Select.Trigger>
          <Select.Popover><ListBox>
            {DISTRICTS.map((item) => <ListBox.Item key={item} id={item}>{item}<ListBox.ItemIndicator /></ListBox.Item>)}
          </ListBox></Select.Popover>
        </Select>
        <TextField name="address" defaultValue={user.address ?? ""} isDisabled={saving} className="sm:col-span-2">
          <Label>Address</Label><TextArea rows={2} autoComplete="street-address" />
        </TextField>
        {operator && (
          <TextField name="farmName" defaultValue={user.farmName ?? ""} isRequired isDisabled={saving} isInvalid={Boolean(errors.farmName)} className="sm:col-span-2">
            <Label>Farm or group name</Label><Input /><FieldError>{errors.farmName}</FieldError>
          </TextField>
        )}
        <Button type="submit" isDisabled={saving} aria-busy={saving} className="bg-green-800 text-white sm:w-fit">
          {saving ? <Spinner size="sm" color="current" aria-hidden /> : <FiSave aria-hidden />}
          {saving ? "Saving..." : "Save profile"}
        </Button>
      </Form>
    </section>
  );
}
