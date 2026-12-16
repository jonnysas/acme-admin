import { getPayment } from "@acme/payments";

export function statusLabel(paymentId: string): string {
  switch (getPayment(paymentId).status) {
    case "paid":
      return "Paid";
    default:
      return "Payment declined";
  }
}
