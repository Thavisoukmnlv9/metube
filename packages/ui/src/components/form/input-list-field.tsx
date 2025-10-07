"use client";

import React from "react";
import { InputList } from "../ui/Input-list";

type InputListFieldProps = {
  value?: string[];
  onChange?: (items: string[]) => void;
  placeholder?: string;
  error?: string;
  setError?: (err: string) => void;
  validate?: (value: string) => string | null;
  labelEmpty?: string;
};

export const InputListField = (props: InputListFieldProps) => {
  return <InputList {...props} />;
};

InputListField.displayName = "InputListField";
