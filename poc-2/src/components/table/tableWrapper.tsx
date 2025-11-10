import { TableClient } from "./tableClient";
import { Product } from "@/lib/types";

export default async function TableWrapper({ searchParams }: { searchParams?: Record<string, string> }) {
  const page = Number(searchParams?.page) || 1;
  const perpage = Number(searchParams?.perpage) || 15;

  const params = new URLSearchParams({ _page: page.toString(), _per_page: perpage.toString() });
  Object.keys(searchParams || {}).forEach((key) => {
    if (!["page", "perpage"].includes(key)) params.append(key, searchParams![key]);
  });

  const res = await fetch(`http://localhost:3001/products?}`, { cache: "no-store" });
  const json = await res.json();
  const data: Product[] = Array.isArray(json.data) ? json.data : [];
  const totalRecords = json.items ?? data.length;

  return <TableClient initialData={data} totalRecords={totalRecords} initialPage={page} initialPageSize={perpage} initialFilters={{}} />;
}
