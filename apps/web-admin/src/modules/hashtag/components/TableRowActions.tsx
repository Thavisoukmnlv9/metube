import { type PropsWithChildren } from "react";
import { useHashtag } from "../contexts/useHashtag";
import type { Row } from "@tanstack/react-table";
import type { IListHashtagDto } from "@metube/dto";
import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@metube/ui";
import {

  EditIcon,
  EyeIcon,
  MoreHorizontalIcon,
  Trash,
} from "lucide-react";
import type { HashtagDialogType } from "../contexts/Context";

export function HashtagTableRowActions({
  row,
}: PropsWithChildren<{ row: Row<IListHashtagDto> }>) {
  const {
    setOpen,
    setCurrentRow,
    tableQuery: { refetch },
  } = useHashtag();

  const handleOpenDialog = (action: HashtagDialogType) => {
    setCurrentRow(row.original);
    setOpen(action);
  };

  return (
    <>
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            className="data-[state=open]:bg-muted flex h-8 w-8 p-0"
          >
            <MoreHorizontalIcon className="h-4 w-4" />
            <span className="sr-only">Open menu</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-[160px]">
          <DropdownMenuItem onClick={() => handleOpenDialog("detail")}>
            View Details
            <DropdownMenuShortcut>
              <EyeIcon size={16} />
            </DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => handleOpenDialog("edit")}>
            Edit
            <DropdownMenuShortcut>
              <EditIcon size={16} />
            </DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => handleOpenDialog("delete")}>
            Delete
            <DropdownMenuShortcut>
              <Trash size={16} />
            </DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
}
