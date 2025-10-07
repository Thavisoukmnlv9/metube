import * as React from "react";
import { cn } from "../../lib/utils";
import { Label } from "./label";
import { FormDescription } from "./form-description";
import { FormMessage } from "./form-message";

interface InputProps extends React.ComponentProps<"input"> {
  label?: string;
  description?: string;
  error?: string;
  required?: boolean;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      type = "text",
      label,
      description,
      error,
      required,
      id,
      ...props
    },
    ref
  ) => {
    const inputId = id || React.useId();

    return (
      <div className="space-y-1 w-full">
        {label && (
          <Label htmlFor={inputId}>
            {label}
            {required && <span className="text-destructive ml-1">*</span>}
          </Label>
        )}

        <input
          id={inputId}
          ref={ref}
          type={type}
          required={required}
          aria-invalid={!!error}
          aria-describedby={
            error
              ? `${inputId}-error`
              : description
                ? `${inputId}-desc`
                : undefined
          }
          className={cn(
            "flex bg-background h-10 w-full rounded-md border border-input px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
            error && "border-destructive focus-visible:ring-destructive",
            className
          )}
          {...props}
        />

        {description && !error && (
          <FormDescription id={`${inputId}-desc`}>
            {description}
          </FormDescription>
        )}

        {error && <FormMessage id={`${inputId}-error`}>{error}</FormMessage>}
      </div>
    );
  }
);

Input.displayName = "Input";

export { Input };
