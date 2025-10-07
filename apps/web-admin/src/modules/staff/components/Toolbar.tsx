import type { IListStaffDto } from "@metube/dto";
import {
  DataTableToolbar,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@metube/ui";
import type { Table } from "@tanstack/react-table";
import { useStaff } from "../contexts/useStaff";

interface StaffToolbarProps {
  table: Table<IListStaffDto>;
}

const StaffToolbar = ({ table }: StaffToolbarProps) => {
  const { roleQuery } = useStaff();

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
      <SelectTrigger className="w-[150px]">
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
          {renderFilterSelect("isActive", "Select a status", [
            { value: "all", label: "All Stratus" },
            { value: "active", label: "Active" },
            { value: "inactive", label: "Inactive" },
          ])}
          {renderFilterSelect("role", "Select a role", [
            { value: "all", label: "All Roles" },
            ...roleQuery.data.map(({ id, name }) => ({
              value: id,
              label: name,
            })),
          ])}
        </>
      )}
    />
  );
};

export default StaffToolbar;
