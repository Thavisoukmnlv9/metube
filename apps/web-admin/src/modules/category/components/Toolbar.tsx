import type { IListCategoriesDto } from "@metube/dto";
import {
  DataTableToolbar,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@metube/ui";
import type { Table } from "@tanstack/react-table";

interface CategoryToolbarProps {
  table: Table<IListCategoriesDto>;
}

const  CategoryToolbar = ({ table }: CategoryToolbarProps) => {
  const renderFilterSelect = (
    columnId: string,
    placeholder: string,
    options: { value: string; label: string }[]
  ) => (
    <Select
      value={table.getColumn(columnId)?.getFilterValue() as string}
      onValueChange={(event) =>
        table.getColumn(columnId)?.setFilterValue(event)
      }
    >
      <SelectTrigger className="w-[150px] ">
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
  return (
    <DataTableToolbar
      table={table}
      renderSlot={() => (
        <>
          {renderFilterSelect("isFeatured", "Select a status", [
            { value: "all", label: "All" },
            { value: "true", label: "Featured" },
            { value: "false", label: "Not Featured" },
          ])}
        </>
      )}
    />
  );
};

export default CategoryToolbar;
