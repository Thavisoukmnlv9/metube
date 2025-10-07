import { type PropsWithChildren } from "react";
import { useCategory } from "../contexts/useCategory";
import type { Row } from "@tanstack/react-table";
import type { IListCategoriesDto } from "@metube/dto";
import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@metube/ui";
import {
  EditIcon,
  MoreHorizontal,
  Trash,
} from "lucide-react";
import type { CategoryDialogType } from "../contexts/Context";

export function CategoryTableRowActions({
  row,
}: PropsWithChildren<{ row: Row<IListCategoriesDto> }>) {
  const {
    setOpen,
    setCurrentRow,
  } = useCategory();

  const handleOpenDialog = (action: CategoryDialogType) => {
    setCurrentRow(row.original);
    setOpen(action);
  };

  return (
    <>
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="h-8 w-8 p-0">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-[160px]">
          <DropdownMenuLabel>Actions</DropdownMenuLabel>

          <DropdownMenuItem onClick={() => handleOpenDialog("edit")}>
            <div className="flex justify-center gap-x-2">
              <DropdownMenuShortcut>
                <EditIcon size={16} />
              </DropdownMenuShortcut>
              Edit Category
            </div>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={() => handleOpenDialog("delete")} className="text-red-600">
            <div className="flex justify-center gap-x-2">
              <DropdownMenuShortcut>
                <Trash size={16} />
              </DropdownMenuShortcut>
              Delete Category
            </div>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
}
