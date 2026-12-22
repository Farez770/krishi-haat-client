"use client";

import { useRef, useState } from "react";
import type { FormEvent } from "react";
import {
  Button, Chip, FieldError, Form, Input, Label, ListBox, Select,
  Spinner, TextArea, TextField, toast,
} from "@heroui/react";
import { FiShoppingBag } from "react-icons/fi";
import PayNowButton from "@/components/batches/pay-now-button";
import { apiFetch, openCheckout } from "@/lib/api";
import { DISTRICTS, isDistrict } from "@/lib/districts";
import type { AppUser } from "@/lib/auth-server";
import type { PublicHarvestBatch } from "@/types/batch";

type SavedOrder = {
  _id: string;
  tranId: string;
  batchTitle: string;
  quantityKg: number;
  pricePerKg: number;
  deliveryCharge: number;
  totalAmount: number;
  status: string;
  paymentStatus: string;
};

const money = new Intl.NumberFormat("en-BD", { style: "currency", currency: "BDT" });

export default function PreorderForm({
  batch,
  buyer,
}: {
  batch: PublicHarvestBatch;
  buyer: Pick<AppUser, "name" | "email" | "phone" | "district" | "address">;
}) {
  const [open, setOpen] = useState(false);
  const [order, setOrder] = useState<SavedOrder | null>(null);
  const [phone, setPhone] = useState(buyer.phone ?? "");
  const [district, setDistrict] = useState(isDistrict(buyer.district ?? "") ? buyer.district ?? "" : "");
  const [address, setAddress] = useState(buyer.address ?? "");
  const [quantity, setQuantity] = useState(String(Math.ceil(batch.minOrderKg)));
  const [attempted, setAttempted] = useState(false);
  const [saving, setSaving] = useState(false);
  const submitting = useRef(false);
  const quantityKg = Number(quantity);
  const quantityError = !Number.isSafeInteger(quantityKg) || quantityKg < 1
    ? "Enter a positive whole number of kilograms."
    : quantityKg < batch.minOrderKg
      ? `The minimum order is ${batch.minOrderKg} kg.`
      : quantityKg > batch.availableKg ? "The quantity exceeds available stock." : "";
  const phoneError = !/^(?:\+?88)?01[3-9]\d{8}$/.test(phone.trim().replace(/[ -]/g, ""))
    ? "Enter a valid Bangladeshi mobile number." : "";
  const districtError = isDistrict(district) ? "" : "Choose a delivery district.";
  const addressError = address.trim() ? "" : "Enter a delivery address.";

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;
    setAttempted(true);
    if (quantityError || phoneError || districtError || addressError) return;
    submitting.current = true;
    setSaving(true);
    try {
      const { order } = await apiFetch<{ order: SavedOrder }>("/orders", {
        method: "POST",
        body: JSON.stringify({
          batchId: batch._id,
          quantityKg,
          buyerPhone: phone.trim(),
          deliveryDistrict: district,
          deliveryAddress: address.trim(),
        }),
      });
      toast.success("Pre-order created successfully.");
      try {
        await openCheckout(order._id);
      } catch (error) {
        toast.danger(error instanceof Error ? error.message : "Could not open Stripe Checkout. Use Pay Now to try again.");
      }
      setOrder(order);
    } catch (error) {
      toast.danger(error instanceof Error && error.message ? error.message : "Could not create your pre-order.");
    } finally {
      submitting.current = false;
      setSaving(false);
    }
  }

  if (order) {
    return (
      <section aria-live="polite" className="space-y-4 rounded-2xl border border-green-200 bg-green-50 p-4">
        <h2 className="text-xl font-semibold text-green-950">Pre-order created</h2>
        <p className="break-words text-sm text-green-950">{order.batchTitle} · {order.quantityKg} kg</p>
        <p className="break-all text-sm text-gray-700">Order reference {order.tranId}</p>
        <div className="flex flex-wrap gap-2">
          <Chip variant="soft" className="capitalize">{order.status}</Chip>
          <Chip color="warning" variant="soft">Payment {order.paymentStatus}</Chip>
        </div>
        <PriceSummary subtotal={order.quantityKg * order.pricePerKg} delivery={order.deliveryCharge} total={order.totalAmount} />
        <PayNowButton orderId={order._id} />
      </section>
    );
  }

  if (!open) {
    return (
      <Button type="button" onPress={() => setOpen(true)} className="min-h-11 bg-green-700 text-white">
        <FiShoppingBag aria-hidden /> Pre-order Now
      </Button>
    );
  }

  const subtotal = quantityError ? null : quantityKg * batch.pricePerKg;

  return (
    <section className="space-y-4 rounded-2xl border border-green-200 p-4">
      <h2 className="text-xl font-semibold text-green-950">Pre-order harvest</h2>
      <Form onSubmit={submit} validationBehavior="aria" className="grid gap-4 sm:grid-cols-2">
        <TextField isReadOnly value={buyer.name ?? ""}>
          <Label>Buyer name</Label><Input />
        </TextField>
        <TextField isReadOnly value={buyer.email ?? ""}>
          <Label>Buyer email</Label><Input />
        </TextField>
        <TextField name="buyerPhone" isRequired isDisabled={saving} value={phone} onChange={setPhone} isInvalid={attempted && Boolean(phoneError)}>
          <Label>Buyer phone</Label><Input type="tel" autoComplete="tel" />
          <FieldError>{phoneError}</FieldError>
        </TextField>
        <Select name="deliveryDistrict" isRequired isDisabled={saving} value={district || null} onChange={(key) => setDistrict(key ? String(key) : "")} isInvalid={attempted && Boolean(districtError)} placeholder="Select a district">
          <Label>Delivery district</Label>
          <Select.Trigger><Select.Value /><Select.Indicator /></Select.Trigger>
          <Select.Popover>
            <ListBox>
              {DISTRICTS.map((item) => <ListBox.Item key={item} id={item}>{item}<ListBox.ItemIndicator /></ListBox.Item>)}
            </ListBox>
          </Select.Popover>
          <FieldError>{districtError}</FieldError>
        </Select>
        <TextField name="deliveryAddress" isRequired isDisabled={saving} value={address} onChange={setAddress} isInvalid={attempted && Boolean(addressError)} className="sm:col-span-2">
          <Label>Delivery address</Label><TextArea rows={2} autoComplete="street-address" />
          <FieldError>{addressError}</FieldError>
        </TextField>
        <TextField name="quantityKg" isRequired isDisabled={saving} isInvalid={Boolean(quantityError)} className="sm:col-span-2">
          <Label>Quantity (kg)</Label>
          <Input type="number" inputMode="numeric" min={Math.ceil(batch.minOrderKg)} max={Math.floor(batch.availableKg)} step={1} value={quantity} onChange={(event) => setQuantity(event.target.value)} />
          <FieldError>{quantityError}</FieldError>
        </TextField>
        <div className="sm:col-span-2">
          <PriceSummary subtotal={subtotal} delivery={batch.deliveryCharge} total={subtotal === null ? null : subtotal + batch.deliveryCharge} />
        </div>
        <Button type="submit" isDisabled={saving} aria-busy={saving} className="bg-green-700 text-white sm:col-span-2">
          {saving ? <><Spinner size="sm" color="current" aria-hidden /> Placing order...</> : "Place pre-order"}
        </Button>
      </Form>
    </section>
  );
}

function PriceSummary({ subtotal, delivery, total }: { subtotal: number | null; delivery: number; total: number | null }) {
  return (
    <dl aria-live="polite" className="space-y-2 rounded-xl bg-green-50 p-3 text-sm">
      <div className="flex justify-between gap-3"><dt>Subtotal</dt><dd>{subtotal === null ? "—" : money.format(subtotal)}</dd></div>
      <div className="flex justify-between gap-3"><dt>Delivery charge</dt><dd>{money.format(delivery)}</dd></div>
      <div className="flex justify-between gap-3 border-t border-green-200 pt-2 font-semibold"><dt>Total (BDT)</dt><dd>{total === null ? "—" : money.format(total)}</dd></div>
    </dl>
  );
}
