import { ReactElement } from "react";

export type Column<T> = {
  key: keyof T;
  label: string;
  className?: string;
};

export type Action<T> = {
  label: string;
  element:ReactElement;
  onClick: (row: T) => void;
  className?: string;
};

export type TableProps<T> = {
  columns: Column<T>[];
  data: T[];
  actions?: Action<T>[];
  renderSubRow?: (row: T) => React.ReactNode;
  idKey?: keyof T;
};
