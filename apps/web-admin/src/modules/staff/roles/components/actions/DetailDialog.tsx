import type { IListRoleDto } from "@metube/dto";
import {
  Badge,
  Button,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  ScrollArea,
  Separator,
} from "@metube/ui";
import { useRole } from "../../contexts/useRole";
import { KeyIcon, UsersIcon } from "lucide-react";
import { permissions } from "@metube/utils";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  currentRow: IListRoleDto;
}

const DetailRoleDialog = ({ currentRow, onOpenChange, open }: Props) => {
  const { setOpen } = useRole();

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
    <Dialog
      open={open}
      onOpenChange={(state) => {
        onOpenChange(state);
      }}
    >
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Role Details</DialogTitle>
        </DialogHeader>

        <ScrollArea className="max-h-[60vh] pr-4">
          <div className="space-y-4">
            <div>
              <h3 className="text-xl font-semibold">{currentRow.name}</h3>
              <p className="text-gray-500">{currentRow.description}</p>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <UsersIcon className="h-4 w-4 text-gray-500" />
                <span className="text-sm">
                  {currentRow.usedCount} staff members
                </span>
              </div>
              <div className="flex items-center gap-2">
                <KeyIcon className="h-4 w-4 text-gray-500" />
                <span className="text-sm">
                  {currentRow.permissions ? currentRow.permissions.length : 0}{" "}
                  permissions
                </span>
              </div>
            </div>

            <Separator />

            <div className="space-y-4">
              <h4 className="text-sm font-medium text-gray-500">Permissions</h4>

              {currentRow.permissions
                ? filteredPermissions(currentRow.permissions).map((category) =>
                    category ? (
                      <div key={category?.module} className="space-y-2">
                        <h5 className="text-sm font-medium">
                          {category?.module}
                        </h5>
                        <div className="flex flex-wrap gap-2">
                          {category?.actions.map((permission) => (
                            <Badge key={permission.key} variant="outline">
                              {permission.label}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <></>
                    )
                  )
                : "No permissions"}
            </div>

            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => onOpenChange(false)}>
                Close
              </Button>
              <Button onClick={() => setOpen("edit")}>Edit</Button>
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
};

export default DetailRoleDialog;
