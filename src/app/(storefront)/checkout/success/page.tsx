import { noindexMetadata } from "@/lib/seo";
import { OrderAccepted } from "../OrderAccepted";

export const metadata = noindexMetadata("Замовлення прийнято");

export default async function SuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ code?: string }>;
}) {
  const { code } = await searchParams;
  return <OrderAccepted code={code} />;
}
