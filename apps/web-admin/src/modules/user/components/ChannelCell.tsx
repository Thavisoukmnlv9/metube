import { Button } from "@metube/ui";
import { useUser } from "../Contexts/useUser";
import type { Row } from "@tanstack/react-table";
import type { IListUserDto } from "@metube/dto";

export const ChannelsCell = ({ row }: { row: Row<IListUserDto> }) => {
  const { setOpen, setCurrentRow } = useUser();

  return (
    <Button
      variant="link"
      className="p-0 h-auto"
      onClick={() => {
        setCurrentRow(row.original);
        setOpen("channel");
      }}
    >
      {row.original.channels} channels
    </Button>
  );
};
