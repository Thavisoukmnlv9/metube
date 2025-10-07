import React from "react";
import { useState } from "react";
import { Plus, X } from "lucide-react";
import { Button } from "./button";
import { Badge } from "./badge";
import { Input } from "./input";
import { cn } from "../../lib/utils";

type InputListProps = {
  value?: string[];
  onChange?: (items: string[]) => void;
  placeholder?: string;
  error?: string;
  setError?: (err: string) => void;
  validate?: (value: string) => string | null; // return error message or null if valid
  labelEmpty?: string;
};

export const InputList = ({
  value,
  onChange,
  placeholder = "Enter value...",
  error,
  setError,
  validate,
  labelEmpty = "No items",
}: InputListProps) => {
  const [newValue, setNewValue] = useState("");

  const addItem = () => {
    const trimmed = newValue.trim();
    if (!trimmed) return;

    if (validate) {
      const errorMsg = validate(trimmed);
      if (errorMsg) {
        setError?.(errorMsg);
        return;
      }
    }

    if (value.includes(trimmed)) {
      setError?.("Value already exists");
      return;
    }

    onChange([...value, trimmed]);
    setNewValue("");
    setError?.("");
  };

  const removeItem = (val: string) => {
    onChange(value.filter((item) => item !== val));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addItem();
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex space-x-2 items-center">
        <Input
          placeholder={placeholder}
          value={newValue}
          onChange={(e) => {
            setNewValue(e.target.value);
            if (error) setError?.("");
          }}
          onKeyDown={handleKeyDown}
          className={cn(error ? "border-red-500" : "", "w-full")}
        />
        <Button
          type="button"
          onClick={addItem}
          className="flex-shrink-0"
          size="icon"
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>

      {error && <p className="text-sm text-red-500">{error}</p>}

      <div className="flex flex-wrap gap-2 mt-2">
        {value.length > 0 ? (
          value.map((val) => (
            <Badge
              key={val}
              variant="secondary"
              className="flex items-center gap-1 px-3 py-1.5"
            >
              {val}
              <button
                type="button"
                onClick={() => removeItem(val)}
                className="ml-1 text-gray-500 hover:text-gray-700 focus:outline-none"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))
        ) : (
          <p className="text-sm text-gray-500 italic">{labelEmpty}</p>
        )}
      </div>
    </div>
  );
};
