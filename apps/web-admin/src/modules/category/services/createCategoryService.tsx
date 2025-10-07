import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { CheckCircle } from 'lucide-react';

import { confirm } from '@metube/ui';
import { trpcClient } from '@/libs/trpc-client';
import { categorySchema, type ICategoryDto } from '@metube/dto';

function useCreateCategoryService({
  refetch,
  onOpenChange,
}: {
  refetch: () => void;
  onOpenChange: (open: boolean) => void;
}) {
  const form = useForm<ICategoryDto>({
    defaultValues: {
      name: '',
      description: '',
      slug: '',
      emoji: '',
      isFeatured: true,
    },
    resolver: zodResolver(categorySchema),
  });

  const onSubmit = async (data: ICategoryDto) => {
    try {
      await trpcClient.category.createCategory.mutate(data);
      form.reset();
      refetch();
      toast.success('Category created successfully!', {
        icon: <CheckCircle className="text-success size-4" />,
      });
      onOpenChange(false);
    } catch {
      confirm({
        actionText: 'Retry',
        title: 'Failed to Create Category',
        description:
          'Something went wrong while creating the category. Please try again.',
        CancelProps: { className: 'hidden' },
      });
    }
  };

  return { form, onSubmit };
}

export { useCreateCategoryService };
