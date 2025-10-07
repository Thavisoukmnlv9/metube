import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { CheckCircle } from "lucide-react";
import { toast } from "sonner";

import { zodResolver } from "@hookform/resolvers/zod";
import { confirm } from "@metube/ui";
import {
  editCategorySchema,
  type IEditCategorySchemaDto,
  type IListCategoriesDto,
} from "@metube/dto";
import { trpcClient } from "@/libs/trpc-client";

function useEditCategoryService({
  refetch,
  onOpenChange,
  currentRow,
}: {
  refetch: () => void;
  onOpenChange: (open: boolean) => void;
  currentRow?: IListCategoriesDto;
}) {
  const form = useForm<IEditCategorySchemaDto>({
    defaultValues: {
      id: currentRow?.id,
      name: currentRow?.name ?? "",
      description: "",
      slug: "",
      emoji: "",
      isFeatured: true,
    },
    resolver: zodResolver(editCategorySchema),
  });

  useEffect(() => {
    if (currentRow) {
      form.reset({
        id: currentRow.id ?? "",
        name: currentRow.name ?? "",
        description: currentRow.description ?? "",
        slug: currentRow.slug ?? "",
        emoji: currentRow.emoji ?? "",
        isFeatured: currentRow.isFeatured ?? false,
        parentId: currentRow.parent?.id ?? undefined,
      });
    }
  }, [currentRow, form]);

  const onSubmit = async (data: IEditCategorySchemaDto) => {
    try {
      await trpcClient.category.update.mutate(data);
      form.reset();
      refetch();
      toast.success(`Category "${data.name}" updated successfully!`, {
        icon: <CheckCircle className="text-success size-4" />,
      });
      onOpenChange(false);
    } catch {
      confirm({
        actionText: "Retry",
        title: "Update Failed",
        description:
          "Something went wrong while updating the category. Please try again.",
        CancelProps: { className: "hidden" },
      });
    }
  };

  return { form, onSubmit };
}

export { useEditCategoryService };
