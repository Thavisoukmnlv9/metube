import { zodResolver } from "@hookform/resolvers/zod"
import { confirm, FormDialog } from "@metube/ui"
import { toast } from "sonner"
import { CheckCircle } from "lucide-react"
import { trpcClient } from "@/libs/trpc-client"
import { useHashtag } from "../../contexts/useHashtag"
import { useForm } from "react-hook-form"
import { useEffect } from "react"
import { editHashtagSchema, type IEditHashtagDto, type IListHashtagDto } from "@metube/dto"

interface Props {
  open: boolean
  onOpenChange: (open: boolean) => void
  currentRow: IListHashtagDto
}

function useHashtagForm({
  refetch,
  onOpenChange,
  currentRow,
}: {
  refetch: () => void
  onOpenChange: (open: boolean) => void
  currentRow?: IListHashtagDto
}) {
  const form = useForm<IEditHashtagDto>({
    defaultValues: {
      id: "",
      name: "",
      status: "ACTIVE",
      isFeatured: false,
    },
    resolver: zodResolver(editHashtagSchema),
  })

  useEffect(() => {
    if (currentRow) {
      form.reset({
        id: currentRow.id || undefined,
        name: currentRow.name ?? "",
        status: currentRow.status === "ACTIVE" || currentRow.status === "BANNED" ? currentRow.status : undefined,
        isFeatured: typeof currentRow.isFeatured === "number" ? Boolean(currentRow.isFeatured) : currentRow.isFeatured,
      })
    }
  }, [currentRow, form])

  const onSubmit = async (data: IEditHashtagDto) => {
    try {
      await trpcClient.hashtag.update.mutate(data)
      form.reset()
      refetch()
      toast.success(`Hashtag "${data.name}" updated successfully!`, {
        icon: <CheckCircle className="text-success size-4" />,
      })
      onOpenChange(false)
    } catch {
      confirm({
        actionText: "Retry",
        title: "Failed to Update Hashtag",
        description: "An error occurred while updating the hashtag. Please check the details and try again.",
        CancelProps: { className: "hidden" },
      })
    }
  }
  return { form, onSubmit }
}

export function EditHashtagDialog({ onOpenChange, open, currentRow }: Props) {
  const {
    tableQuery: { refetch },
  } = useHashtag()
  const { form, onSubmit } = useHashtagForm({ refetch, onOpenChange, currentRow })

  return (
    <FormDialog
      open={open}
      onOpenChange={onOpenChange}
      formInstance={form}
      onSubmit={onSubmit}
      title="Edit Hashtag"
      description="Update hashtag details and settings."
      id="hashtag-form"
      className="max-w-md"
    >
      <FormDialog.Field name="name" label="Hashtag Name" description="Include the # symbol">
        <FormDialog.InputGroup.Input />
      </FormDialog.Field>

      <FormDialog.Field name="status" label="Status">
        <FormDialog.InputGroup.Select
          options={[
            { label: "Active", value: "ACTIVE" },
            { label: "Banned", value: "BANNED" },
          ]}
        />
      </FormDialog.Field>
      <FormDialog.Field name="isFeatured">
        <FormDialog.InputGroup.Switch label="Featured Hashtag" />
      </FormDialog.Field>
      <FormDialog.Field name="manuallySetTrending">
        <FormDialog.InputGroup.Switch label="Manually Set as Trending" />
      </FormDialog.Field>
    </FormDialog>
  )
}
