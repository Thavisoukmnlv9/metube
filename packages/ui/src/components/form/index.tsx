import { type FieldValues, type UseFormReturn } from "react-hook-form";
import React from "react";

import { CheckboxFormField } from "./checkbox";
import { Combobox } from "./combobox";
import { DatePicker } from "./date-picker";
import { DateTimePicker } from "./datetime-picker";
import { EmojiPickerCombobox } from "./emoji-picker";
import { Form as FormUI } from "./react-hook-form";
import { FormCheckbox } from "./form-checkbox";
import { FormField } from "./form-field";
import { HashtagInput } from "./hashtag";
import { ImageInput } from "./image-input";
import { InfiniteComboboxField } from "./infinite-combobox-field";
import { PasswordInput } from "./password-input";
import { RadioGroupField } from "./radio-group";
import { Select } from "./select";
import { Switch } from "./switch";
import { VideoInput } from "./video-input";
import { VirtualizerCombobox } from "./virtualizer-combobox";

import { cn } from "../../lib/utils";
import {
  Button,
  Input,
  PasswordField,
  Textarea,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../../index";
import { InputListField } from "./input-list-field";
import { InputNumberField } from "./input-number-field";
import { RadioField } from "./radio";

interface BaseFormProps<TVariables extends FieldValues = FieldValues> {
  formInstance: UseFormReturn<TVariables>;
  onSubmit: (data: TVariables) => void;
  saveButtonText?: string;
  children: React.ReactNode;
  className?: string;
  showButton?: boolean;
  id?: string;
}

export const Form = <TVariables extends FieldValues>({
  formInstance,
  onSubmit,
  saveButtonText = "save",
  children,
  className,
  showButton = true,
  id,
}: BaseFormProps<TVariables>) => {
  const { handleSubmit, formState } = formInstance;

  return (
    <FormUI {...formInstance}>
      <form onSubmit={handleSubmit(onSubmit)} className={cn(className)} id={id}>
        {children}
        {showButton && (
          <Button
            form={id}
            type="submit"
            loading={formState.isSubmitting}
            disabled={formState.isSubmitting}
          >
            {saveButtonText}
          </Button>
        )}
      </form>
    </FormUI>
  );
};

interface FormDialogProps<TVariables extends FieldValues = FieldValues>
  extends BaseFormProps<TVariables> {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  title?: string;
  description?: string;
  resetOnClose?: boolean;
}

export const FormDialog = <TVariables extends FieldValues>({
  formInstance,
  onSubmit,
  children,
  className,
  id = "form-dialog",
  open,
  onOpenChange = () => {},
  title = "Create New Item",
  description = "Fill in the details below to create a new item.",
  saveButtonText = "Save",
  resetOnClose = true,
}: FormDialogProps<TVariables>) => {
  const { handleSubmit, formState, reset } = formInstance;

  const handleOpenChange = (state: boolean) => {
    if (resetOnClose) {
      reset();
    }
    onOpenChange(state);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent
        className={cn("max-w-4xl max-h-[90vh] overflow-y-auto", className)}
      >
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>

        <FormUI {...formInstance}>
          <form
            onSubmit={handleSubmit(onSubmit)}
            className={cn(className)}
            id={id}
          >
            {children}
          </form>
        </FormUI>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button form={id} type="submit" loading={formState.isSubmitting}>
            {saveButtonText}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

const InputGroup = {
  Input,
  ImageInput,
  PasswordField,
  PasswordInput,
  Combobox,
  Textarea,
  Switch,
  Select,
  EmojiPicker: EmojiPickerCombobox,
  Radio: RadioGroupField,
  RadioField,
  Checkbox: CheckboxFormField,
  FormCheckbox,
  Video: VideoInput,
  DateTimePicker,
  DatePicker,
  HashtagInput,
  VirtualizerCombobox,
  InfiniteCombobox: InfiniteComboboxField,
  InfiniteComboboxField,
  InputListField,
  InputNumberField,
};

Form.Field = FormField;
FormDialog.Field = FormField;
Form.Button = Button;
Form.InputGroup = InputGroup;
FormDialog.InputGroup = InputGroup;
