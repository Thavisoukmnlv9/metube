import { type IListCategoriesDto } from "@metube/dto";
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Form,
} from "@metube/ui";

import { useDeleteCategoryService } from "../../services/deleteCategoryService";
import { useCategory } from "../../contexts/useCategory";
import type { WithCurrentRow } from "@/interface";

const ActionVideosOption = [
  {
    value: "REASSIGN",
    label: "Reassign to another category",
  },
  {
    value: "UNCATEGORIZED",
    label: "Move to Uncategorized",
  },
];

export function DeleteCategoryDialog({
  onOpenChange,
  open,
  currentRow,
}: WithCurrentRow<IListCategoriesDto>) {
  const {
    tableQuery: { refetch },
    comboboxQuery: { data: categories },
  } = useCategory();
  const { form, onSubmit } = useDeleteCategoryService({
    refetch,
    onOpenChange,
    currentRow,
  });
  const nameValue = form.watch("name");
  const isNameMatching = nameValue === currentRow.name;

  return (
    <Dialog
      open={open}
      onOpenChange={(state) => {
        form.reset();
        onOpenChange(state);
      }}
    >
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Delete Category</DialogTitle>
          <DialogDescription>
            Are you sure you want to delete the "{currentRow.name}" category?
          </DialogDescription>
        </DialogHeader>
        <Form
          formInstance={form}
          onSubmit={onSubmit}
          showButton={false}
          id="staff-form"
          className="grid gap-4 py-4"
        >
          <Form.Field name="action" label="Action for Videos">
            <Form.InputGroup.Select options={ActionVideosOption} />
          </Form.Field>
          {form.watch("action") === "REASSIGN" && (
            <Form.Field name="reassign" label="Reassign to Category">
              <Form.InputGroup.Combobox options={categories?.data || []} />
            </Form.Field>
          )}
          <Form.Field
            name="name"
            label={`Type "${currentRow.name}" to confirm`}
          >
            <Form.InputGroup.Input />
          </Form.Field>
        </Form>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button
            form="staff-form"
            type="submit"
            loading={form.formState.isSubmitting}
            disabled={!isNameMatching}
          >
            Save Changes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
