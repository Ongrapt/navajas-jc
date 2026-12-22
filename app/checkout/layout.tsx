import { paginaDePago } from "@/lib/seo";

export const metadata = paginaDePago("Finalizar compra");

export default function CheckoutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
