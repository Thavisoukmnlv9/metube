import { useForm } from "react-hook-form";
import { useEffect } from "react";
import { toast } from "sonner";
import { CheckCircle } from "lucide-react";

import { zodResolver } from "@hookform/resolvers/zod";
import { trpcClient } from "@/libs/trpc-client";
import {
  deleteCategorySchema,
  type IDeleteCategorySchemaDto,
  type IListCategoriesDto,
} from "@metube/dto";

export function useDeleteCategoryService({
  refetch,
  onOpenChange,
  currentRow,
}: {
  refetch: () => void;
  onOpenChange: (open: boolean) => void;
  currentRow?: IListCategoriesDto;
}) {
  const form = useForm<IDeleteCategorySchemaDto>({
    defaultValues: {
      id: "",
    },
    resolver: zodResolver(deleteCategorySchema),
  });

  useEffect(() => {
    if (currentRow) {
      form.reset({
        id: currentRow.id ?? "",
      });
    }
  }, [currentRow, form]);

  const onSubmit = async (data: IDeleteCategorySchemaDto) => {
    try {
      await trpcClient.category.delete.mutate(data);
      form.reset();
      refetch();
      toast.success(`Category deleted successfully.`, {
        icon: <CheckCircle className="text-success size-4" />,
      });
      onOpenChange(false);
    } catch {
      toast.error("Failed to delete the category. Please try again.", {
        action: {
          label: "Retry",
          onClick: () => onSubmit(data),
        },
      });
    }
  };

  return { form, onSubmit };
}
