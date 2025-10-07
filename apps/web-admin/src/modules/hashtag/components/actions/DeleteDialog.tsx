import { zodResolver } from "@hookform/resolvers/zod"
import { toast } from "sonner"
import { CheckCircle } from "lucide-react"
import { trpcClient } from "@/libs/trpc-client"
import { useHashtag } from "../../contexts/useHashtag"
import { useForm } from "react-hook-form"
import { useEffect } from "react"
import { deleteHashtagSchema, type IDeleteHashtagDto, type IListHashtagDto } from "@metube/dto"
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Form,
} from "@metube/ui"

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
  const form = useForm<IDeleteHashtagDto>({
    defaultValues: {
      id: "",
      name: "",
    },
    resolver: zodResolver(deleteHashtagSchema),
  })

  useEffect(() => {
    if (currentRow) {
      form.reset({
        id: currentRow.id || undefined,
      })
    }
  }, [currentRow, form])

  const onSubmit = async (data: IDeleteHashtagDto) => {
    try {
      await trpcClient.hashtag.delete.mutate(data)
      form.reset()
      refetch()
      toast.success(`Hashtag "${data.name}" deleted successfully!`, {
        icon: <CheckCircle className="text-success size-4" />,
      })
      onOpenChange(false)
    } catch {
      toast.error(
        "Failed to delete Hashtag. An error occurred while updating the hashtag. Please check the details and try again.",
        {
          action: {
            label: "Retry",
            onClick: () => onSubmit(data),
          },
        },
      )
    }
  }
  return { form, onSubmit }
}
export function DeleteHashtagDialog({ onOpenChange, open, currentRow }: Props) {
  const {
    tableQuery: { refetch },
  } = useHashtag()
  const { form, onSubmit } = useHashtagForm({ refetch, onOpenChange, currentRow })
  const nameValue = form.watch("name")
  const isNameMatching = nameValue === currentRow.name

  return (
    <Dialog
      open={open}
      onOpenChange={(state) => {
        form.reset()
        onOpenChange(state)
      }}
    >
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Delete Hashtag</DialogTitle>
          <DialogDescription>Are you sure you want to delete "{currentRow.name}"</DialogDescription>
        </DialogHeader>
        <Form formInstance={form} onSubmit={onSubmit} showButton={false} id="staff-form" className="grid gap-4 py-4">
          <Form.Field name="name" label={`Type "${currentRow.name}" to confirm`}>
            <Form.InputGroup.Input placeholder={currentRow.name} />
          </Form.Field>
        </Form>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button form="staff-form" type="submit" loading={form.formState.isSubmitting} disabled={!isNameMatching}>
            Save Changes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
