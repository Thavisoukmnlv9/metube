import { useState, type PropsWithChildren } from "react";
import { useTableSearchParams } from 'tanstack-table-search-params';
import { keepPreviousData, useQuery } from '@tanstack/react-query';

import type { IListCategoriesDto } from "@metube/dto";
import { useDialogState } from '@metube/ui';

import { categoryRoute } from '../routes';
import { CategoryContext, type CategoryDialogType } from "./Context";
import { fetchAllCategories, fetchAllCategoriesCombobox } from "../services/fetchCategories";

export default function CategoryProvider({ children }: PropsWithChildren) {
  const [open, setOpen] = useDialogState<CategoryDialogType>(null);
  const [currentRow, setCurrentRow] = useState<IListCategoriesDto | null>(null);

  const navigate = categoryRoute.useNavigate();
  const query = categoryRoute.useSearch();

  const stateAndOnChanges = useTableSearchParams({
    push: (url) => {
      const searchParams = new URLSearchParams(url.split("?")[1]);
      navigate({ search: Object.fromEntries(searchParams.entries()) });
    },
    query,
    pathname: categoryRoute.path,
  });
  const tableQuery = useQuery({
    queryKey: [
      "listCategory",
      stateAndOnChanges.state.columnFilters,
      stateAndOnChanges.state.globalFilter,
      stateAndOnChanges.state.pagination,
      stateAndOnChanges.state.sorting,
    ],
    queryFn: () =>
      fetchAllCategories({
        columnFilters: stateAndOnChanges.state.columnFilters,
        globalFilter: stateAndOnChanges.state.globalFilter,
        pagination: stateAndOnChanges.state.pagination,
        sorting: stateAndOnChanges.state.sorting,
      }),
    initialData: { data: [], total: 0 },
    placeholderData: keepPreviousData,
  });

  const comboboxQuery = useQuery({
    queryKey: ["listCategoryCombobox"],
    queryFn: () => fetchAllCategoriesCombobox(),
    initialData: { data: [], total: 0 },
    placeholderData: keepPreviousData,
  });
  return (
    <CategoryContext
      value={{
        open,
        setOpen,
        currentRow,
        setCurrentRow,
        tableQuery,
        comboboxQuery,
        stateAndOnChanges,
      }}
    >
      {children}
    </CategoryContext>
  );
}
