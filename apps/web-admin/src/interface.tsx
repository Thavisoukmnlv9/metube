import type { FieldValues, UseFormReturn } from "react-hook-form";

export interface IForm<T extends FieldValues = FieldValues> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  form: UseFormReturn<T> | any;
}
export interface BaseDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export interface WithCurrentRow<T> extends BaseDialogProps {
  currentRow: T;
}
export interface BaseFormProps<T extends FieldValues> {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    form: UseFormReturn<T>;
    onSubmit: (data: T) => Promise<void>;
}

