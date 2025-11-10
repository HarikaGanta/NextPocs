export type Column<T> = {
  key: keyof T;
  label: string;
};

export type ExpandableTableProps<T, IdKey extends keyof T> = {
  columns: Column<T>[];
  data: T[];
  idKey?: IdKey;
};

export type Product = {
  id: number;
  name: string;
  type: string;
  category: string;
  qty_in_stock: number;
  status: string;
};

export type ProductResponse = {
  first: number;
  prev: number | null;
  next: number | null;
  last: number;
  pages: number;
  items: number;
  data: Product[];
};
