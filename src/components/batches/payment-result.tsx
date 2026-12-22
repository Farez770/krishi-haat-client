"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Alert, Button, Chip, Modal, Spinner, toast } from "@heroui/react";
import { FiArrowLeft, FiRefreshCw } from "react-icons/fi";
import PayNowButton from "@/components/batches/pay-now-button";
import { apiFetch } from "@/lib/api";

type PaymentStatus = {
  order: {
    batchId: string;
    batchTitle: string;
    quantityKg: number;
    totalAmount: number;
    tranId: string;
    paymentStatus: string;
  };
  attempt: { id: string; status: "PENDING" | "VALID" | "FAILED" | "CANCELLED"; refundReason?: string } | null;
  canPay: boolean;
};

const money = new Intl.NumberFormat("en-BD", { style: "currency", currency: "BDT" });

export default function PaymentResult({ orderId, attemptId, result }: {
  orderId: string;
  attemptId: string | null;
  result: "success" | "fail" | "cancel";
}) {
  const [data, setData] = useState<PaymentStatus | null>(null);
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [refresh, setRefresh] = useState(0);
  const cancelling = useRef(false);
  const notified = useRef("");
  const [cancelBusy, setCancelBusy] = useState(false);
  const [confirmCancel, setConfirmCancel] = useState(false);
  const checkoutPath = `/payments/checkout/${orderId}`;

  function reload() {
    setError("");
    setLoading(true);
    setRefresh((current) => current + 1);
  }

  useEffect(() => {
    const controller = new AbortController();
    const query = attemptId ? `?attemptId=${encodeURIComponent(attemptId)}` : "";
    apiFetch<PaymentStatus>(`${checkoutPath}/status${query}`, { signal: controller.signal, cache: "no-store" })
      .then((response) => {
        if (controller.signal.aborted) return;
        const outcome = response.attempt?.status;
        const paymentStatus = response.order.paymentStatus;
        const noticeKey = `${orderId}:${response.attempt?.id}:${paymentStatus}:${outcome}`;
        if (notified.current !== noticeKey && paymentStatus === "paid") {
          notified.current = noticeKey;
          toast.success("Payment verified successfully.");
        } else if (notified.current !== noticeKey && outcome === "FAILED" && paymentStatus === "unpaid" && result === "fail") {
          notified.current = noticeKey;
          toast.danger("Payment failed. Nothing was charged for this attempt.");
        }
        if (response.order.paymentStatus === "unpaid" &&
          ((outcome === "FAILED" && result !== "fail") || (outcome === "CANCELLED" && result === "success"))) {
          const next = outcome === "FAILED" ? "fail" : "cancel";
          const params = new URLSearchParams({ orderId, attemptId: response.attempt!.id });
          router.replace(`/payment/${next}?${params}`);
        }
        setData(response);
      })
      .catch((error: unknown) => {
        if (!controller.signal.aborted) setError(error instanceof Error ? error.message : "Could not verify payment status.");
      })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [attemptId, checkoutPath, orderId, refresh, result, router]);

  async function cancel() {
    if (data?.attempt?.status !== "PENDING" || cancelling.current) return;
    cancelling.current = true;
    setCancelBusy(true);
    try {
      await apiFetch(`${checkoutPath}/cancel`, {
        method: "POST",
        body: JSON.stringify({ attemptId: data.attempt.id }),
      });
      setConfirmCancel(false);
      toast.success("Checkout cancelled.");
    } catch (error) {
      toast.danger(error instanceof Error ? error.message : "Could not cancel checkout.");
    } finally {
      cancelling.current = false;
      setCancelBusy(false);
      reload();
    }
  }

  const status = data?.order.paymentStatus;
  let heading = "Payment status";
  let message = "Check the current payment status for this order.";
  if (status === "paid") {
    heading = "Payment successful";
    message = "Your payment was verified and your order is confirmed.";
  } else if (status === "refund_pending" || status === "refunded") {
    heading = status === "refunded" ? "Payment refunded" : "Refund pending";
    message = status === "refunded"
      ? "Stripe confirmed the full refund."
      : data?.attempt?.refundReason === "batch_unavailable"
        ? "The batch sold out or closed before your payment could be fulfilled. A full refund is pending."
        : "Your payment was received. The order was cancelled and a refund is being processed.";
  } else if (data?.attempt?.status === "FAILED" || data?.attempt?.status === "CANCELLED") {
    heading = data.attempt.status === "FAILED" ? "Payment failed" : "Checkout cancelled";
    message = "Nothing was charged for this payment attempt.";
  } else if (data?.attempt?.status === "PENDING") {
    heading = result === "cancel" ? "You left Checkout" : "Payment verification pending";
    message = "Payment has not been confirmed. You can refresh the status or return to Checkout.";
  }

  return (
    <div className="space-y-5 rounded-3xl border border-green-100 bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-bold text-green-950">{loading || error ? "Payment status" : heading}</h1>
      {loading ? <p role="status" className="flex items-center gap-2"><Spinner size="sm" /> Checking payment status...</p> : error ? (
        <Alert status="danger"><Alert.Indicator /><Alert.Content><Alert.Title>{error}</Alert.Title></Alert.Content></Alert>
      ) : data && (
        <>
          <p className="text-sm text-gray-700">{message}</p>
          <Chip variant="soft" color={status === "paid" ? "success" : "default"} className="capitalize">{status?.replaceAll("_", " ")}</Chip>
          <dl className="grid gap-3 rounded-xl bg-green-50 p-4 text-sm sm:grid-cols-2">
            <div><dt>Batch</dt><dd className="break-words font-semibold">{data.order.batchTitle}</dd></div>
            <div><dt>Quantity</dt><dd className="font-semibold">{data.order.quantityKg} kg</dd></div>
            <div><dt>Amount</dt><dd className="font-semibold">{money.format(data.order.totalAmount)}</dd></div>
            <div><dt>Transaction ID</dt><dd className="break-all font-semibold">{data.order.tranId}</dd></div>
          </dl>
          <div className="flex flex-wrap gap-2">
            {data.canPay && <PayNowButton orderId={orderId} label={data.attempt?.status === "PENDING" ? "Return to Checkout" : "Try payment again"} />}
            {result === "cancel" && data.attempt?.status === "PENDING" && (
              <Button type="button" variant="outline" isDisabled={cancelBusy} onPress={() => setConfirmCancel(true)}>
                Cancel Checkout
              </Button>
            )}
          </div>
          <Link href={`/batches/${data.order.batchId}`} className="inline-flex items-center gap-2 text-sm font-semibold text-green-800"><FiArrowLeft aria-hidden /> Back to batch</Link>
        </>
      )}
      <div className="flex flex-wrap items-center gap-3">
        <Link href="/dashboard/user/orders" className="font-semibold text-green-800 underline">My Orders</Link>
        {(error || data?.attempt?.status === "PENDING" || status === "refund_pending") && (
          <Button type="button" size="sm" variant="outline" isDisabled={loading || cancelBusy} onPress={reload}><FiRefreshCw aria-hidden /> Refresh status</Button>
        )}
      </div>
      <Modal>
        <Modal.Backdrop
          isOpen={confirmCancel && data?.attempt?.status === "PENDING"}
          onOpenChange={(open) => { if (!cancelBusy) setConfirmCancel(open); }}
          isDismissable={!cancelBusy}
          isKeyboardDismissDisabled={cancelBusy}
        >
          <Modal.Container size="sm" placement="center">
            <Modal.Dialog>
              <Modal.Header><Modal.Heading>Cancel Checkout?</Modal.Heading></Modal.Header>
              <Modal.Body><p>This closes the current payment attempt. You can retry if the order is still eligible.</p></Modal.Body>
              <Modal.Footer>
                <Button type="button" variant="outline" isDisabled={cancelBusy} onPress={() => setConfirmCancel(false)}>Keep Checkout</Button>
                <Button type="button" variant="danger" isDisabled={cancelBusy} aria-busy={cancelBusy} onPress={cancel}>
                  {cancelBusy ? "Cancelling..." : "Cancel Checkout"}
                </Button>
              </Modal.Footer>
            </Modal.Dialog>
          </Modal.Container>
        </Modal.Backdrop>
      </Modal>
    </div>
  );
}
