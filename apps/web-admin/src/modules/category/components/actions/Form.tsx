import type { BaseFormProps } from "@/interface";
import type { IListCategoriesComboboxDto } from "@metube/dto";
import { FormDialog } from "@metube/ui";
import { type FieldValues } from "react-hook-form";


interface CategoryFormFields<T extends FieldValues> extends BaseFormProps<T> {
  categories: { data: IListCategoriesComboboxDto[]; total: number };
}

export function CategoryForm<T extends FieldValues>({
    open,
    onOpenChange,
    form,
    onSubmit,
    categories,
}: CategoryFormFields<T>) {
    return (
        <FormDialog
            open={open}
            onOpenChange={onOpenChange}
            formInstance={form}
            onSubmit={onSubmit}
            id="staff-form"
            className="space-y-6"
        >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <FormDialog.Field
                        name="emoji"
                        label="Emoji Icon"
                        description="Pick an emoji that best symbolizes your category."
                    >
                        <FormDialog.InputGroup.EmojiPicker />
                    </FormDialog.Field>
                </div>
                <div className="space-y-2">
                    <FormDialog.Field
                        name="name"
                        label="Category Name"
                        description="Choose a clear and concise name for your category."
                    >
                        <FormDialog.InputGroup.Input placeholder="e.g. Travel, Cooking, Tech Tips" />
                    </FormDialog.Field>
                </div>
            </div>
            <FormDialog.Field
                name="slug"
                label="Category Slug"
                description="Determine who can see this category."
            >
                <FormDialog.InputGroup.Input className="w-full" />
            </FormDialog.Field>
            <FormDialog.Field
                name="parentId"
                label="Parent"
                description="Parent an existing category or create a new one. Pick a slug "
            >
                <FormDialog.InputGroup.Combobox options={categories.data} />
            </FormDialog.Field>
            <FormDialog.Field
                name="description"
                label="Category Description"
                description="Give a short overview of the content this category includes."
            >
                <FormDialog.InputGroup.Textarea placeholder="e.g. Videos and guides about traveling around Southeast Asia." />
            </FormDialog.Field>
            <FormDialog.Field name="isFeatured" >
                <FormDialog.InputGroup.Switch  label="Featured Category"/>
            </FormDialog.Field>
        </FormDialog>
    );
}
