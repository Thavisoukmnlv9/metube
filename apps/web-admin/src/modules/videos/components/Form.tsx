import { Form } from "@metube/ui";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

const FormSchema = z.object({
  name: z.string().min(2, { message: "Video Name must be at least 2 characters long.", })
    .max(50, { message: "Video Name must be less than 50 characters.", }),
  slug: z.string().min(1, { message: "Video Slug is required. Please select who can view this video.", }),
  emoji: z.string().min(2, { message: "Emoji Icon is required. Please pick a valid emoji.", }),
  description: z.string().max(300, { message: "Video Description should be under 300 characters.", }).optional(),

});

const slugOptions = [
  { value: "PUBLIC", label: "Public – Visible to everyone" },
  { value: "PRIVATE", label: "Private – Only visible to you" },
];

function useVideoForm() {
  const form = useForm<z.infer<typeof FormSchema>>({
    defaultValues: {
      name: "",
      description: "",
      slug: "",
      emoji: "",
    },
    resolver: zodResolver(FormSchema),
  });
  const onSubmit = async (data: z.infer<typeof FormSchema>) => {
    try {
      form.reset();
    } catch (error) {
      console.error("Error:", error);
      form.setError("root", {
        type: "manual",
        message: "Form submission failed. Please check your inputs and try again.",
      });
    }
  };
  return { form, onSubmit };
}

export function VideoForm() {
  const { form, onSubmit } = useVideoForm();
  return (
    <Form formInstance={form} onSubmit={onSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Form.Field name="emoji" label="Emoji Icon"
            description="Pick an emoji that best symbolizes your video.">
            <Form.InputGroup.EmojiPicker />
          </Form.Field>
        </div>
        <div className="space-y-2">
          <Form.Field name="name" label="Video Name"
            description="Choose a clear and concise name for your video.">
            <Form.InputGroup.Input placeholder="e.g. Travel, Cooking, Tech Tips" />
          </Form.Field>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
        <Form.Field name="slug" label="Video Slug"
            description="Determine who can see this video.">
            <Form.InputGroup.Input className="w-full" />
          </Form.Field>
        </div>
        <div className="space-y-2">
        <Form.Field name="parentId" label="Parent"
            description="Parent an existing video or create a new one. Pick a slug ">
            <Form.InputGroup.Combobox options={slugOptions} />
          </Form.Field>
        </div>
      </div>
      <Form.Field name="description" label="Video Description"
        description="Give a short overview of the content this video includes.">
        <Form.InputGroup.Textarea placeholder="e.g. Videos and guides about traveling around Southeast Asia." />
      </Form.Field>
    </Form>
  );
}
