import { redirect } from "next/navigation";

export default function LegacyPagosRedirectPage() {
  redirect("/soluciones-compartidas/bb-payment");
}
