import { useCategory } from "../contexts/useCategory";
import { CreateCategoryDialog } from "./actions/CreateCategory";
import { DeleteCategoryDialog } from "./actions/DeleteCategory";
import { EditCategoryDialog } from "./actions/EditCategory";

export function CategoryDialogs() {
  const { open, setOpen, currentRow } = useCategory();
  return (
    <>
      <CreateCategoryDialog
        key="category-add"
        open={open === "add"}
        onOpenChange={() => setOpen("add")}
      />
      {currentRow && (
        <EditCategoryDialog
          currentRow={currentRow}
          key="category-edit"
          open={open === "edit"}
          onOpenChange={() => setOpen("edit")}
        />
      )}
      {currentRow && (
        <DeleteCategoryDialog
          currentRow={currentRow}
          key="category-delete"
          open={open === "delete"}
          onOpenChange={() => setOpen("delete")}
        />
      )}
    </>
  );
}

