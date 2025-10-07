import React, { forwardRef } from "react";
import { RadioGroup, RadioGroupItem } from "../../index";
import { FormControl, FormLabel } from "./react-hook-form";
import { cn } from "../../lib/utils";

type RadioFieldProps = {
  onChange?: (value: string) => void;
  className?: string;
  defaultValue?: string;
  radioValue: string;
  value?: string;
  label: string;
  disabled?: boolean;
  id?: string;
  name?: string;
};

export const RadioField = forwardRef<
  React.ElementRef<typeof RadioGroup>,
  RadioFieldProps
>((props, ref) => {
  return (
    <div className={cn(props, "mx-2")}>
      <FormControl>
        <RadioGroup
          ref={ref}
          disabled={props.disabled}
          className={cn("flex my-2", props.className)}
          onValueChange={props.onChange}
          defaultValue={props.defaultValue}
          value={props.value}
          id={props.id}
          name={props.name}
        >
          <div className="flex space-x-2">
            <RadioGroupItem
              value={props.radioValue}
              checked={props.radioValue === props.value}
              id={props.radioValue}
            >
              {props.label}
            </RadioGroupItem>
            <FormLabel htmlFor={props.radioValue}>{props.label}</FormLabel>
          </div>
        </RadioGroup>
      </FormControl>
    </div>
  );
});

RadioField.displayName = "RadioField";
