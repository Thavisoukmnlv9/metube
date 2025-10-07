import { trpcClient } from "@/libs/trpc-client";
import type { IListStaffDto } from "@metube/dto";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  Badge,
  Button,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  Loading,
  Separator,
} from "@metube/ui";
import { formatDate, permissions } from "@metube/utils";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { UserIcon } from "lucide-react";
import { useStaff } from "../../contexts/useStaff";

interface IDetailStaff {
  isActive: boolean;
  id: string;
  name: string;
  email: string;
  image: string | null;
  lastActiveAt: string | null;
  role: {
    id: string;
    name: string;
    permissions: string[] | null;
  };
}

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  currentRow: IListStaffDto;
}

export function DetailStaffDialog({ onOpenChange, open, currentRow }: Props) {
  const { setOpen } = useStaff();

  const { data } = useQuery<IDetailStaff>({
    queryKey: ["staff", currentRow.id],
    queryFn: () => trpcClient.staff.detail.query({ id: currentRow.id }),
    placeholderData: keepPreviousData,
  });

  return (
    <Dialog
      open={open}
      onOpenChange={(state) => {
        onOpenChange(state);
      }}
    >
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Staff Member Details</DialogTitle>
        </DialogHeader>

        {data ? (
          <Content
            data={data}
            onClose={() => {
              onOpenChange(false);
            }}
            onOpenEdit={() => {
              setOpen("edit");
            }}
          />
        ) : (
          <Loading className="!h-fit" />
        )}
      </DialogContent>
    </Dialog>
  );
}

const Content = ({
  data,
  onClose,
  onOpenEdit,
}: {
  data: IDetailStaff;
  onClose: () => void;
  onOpenEdit: () => void;
}) => {
  const filteredPermissions = (values: string[]) =>
    permissions
      .map((section) => {
        const filteredActions = section.actions.filter((action) =>
          values.includes(action.key)
        );
        return filteredActions.length
          ? { ...section, actions: filteredActions }
          : null;
      })
      .filter(Boolean);

  return (
    <>
      <div className="space-y-4">
        <div className="flex items-center gap-4">
          <Avatar className="h-16 w-16">
            <AvatarImage
              src={data.image || "/placeholder.svg"}
              alt={data.name}
            />
            <AvatarFallback>
              <UserIcon className="text-primary size-8" />
            </AvatarFallback>
          </Avatar>
          <div>
            <h3 className="text-xl font-semibold">{data.name}</h3>
            <p className="text-gray-500">{data.email}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <h4 className="text-sm font-medium text-gray-500">Role</h4>
            <p className="font-medium">{data.role ? data.role.name : "N/A"}</p>
          </div>
          <div>
            <h4 className="text-sm font-medium text-gray-500">Status</h4>
            <div className="mt-1">
              {data.isActive ? (
                <Badge variant="success">Active</Badge>
              ) : (
                <Badge variant="secondary">Inactive</Badge>
              )}
            </div>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-medium text-gray-500">Last Active</h4>
          <p>{data.lastActiveAt ? formatDate(data.lastActiveAt) : "N/A"}</p>
        </div>

        <Separator />

        <div>
          <h4 className="text-sm font-medium text-gray-500 mb-2">
            Permissions
          </h4>
          <div className="space-y-2">
            {data.role.permissions &&
              filteredPermissions(data.role.permissions).map(
                (category, idx) => {
                  if (!category) return null;

                  return (
                    <div key={idx} className="space-y-1">
                      <h5 className="text-xs font-semibold">
                        {category.module}
                      </h5>
                      <div className="flex flex-wrap gap-2">
                        {category.actions.map((permission) => (
                          <Badge
                            key={permission.key}
                            variant="outline"
                            className="bg-gray-50 dark:bg-gray-800"
                          >
                            {permission.label}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  );
                }
              )}
          </div>
        </div>

        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
          <Button onClick={onOpenEdit}>Edit</Button>
        </div>
      </div>
    </>
  );
};
