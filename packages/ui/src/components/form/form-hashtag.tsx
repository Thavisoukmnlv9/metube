import React, { useState, ChangeEvent, KeyboardEvent } from "react";
import { Badge } from "../ui/badge";
import { X } from "lucide-react";

interface HashtagInputProps {
  value?: string[];
  onChange?: (value: string[]) => void;
  onBlur?: () => void;
  name?: string;
  maxTags?: number;
  placeholder?: string;
  className?: string;
}

export function HashtagInput({
  value = [],
  onChange,
  onBlur,
  maxTags = 10,
  placeholder = "Type and press Enter...",
  className = "",
}: HashtagInputProps) {
  const [inputValue, setInputValue] = useState("");
  const [error, setError] = useState<string | null>(null);

  // const isValidHashtag = (tag: string) => /^[a-zA-Z0-9_]+$/.test(tag);

  const addHashtag = () => {
    const tag = inputValue.trim();
    if (!tag) return;

    if (value.includes(tag)) {
      setError("This hashtag already exists");
      return;
    }
    if (value.length >= maxTags) {
      setError(`You can only add up to ${maxTags} hashtags`);
      return;
    }

    const newTags = [...value, tag];
    onChange?.(newTags);
    setInputValue("");
    setError(null);
  };

  const removeHashtag = (tagToRemove: string) => {
    const newTags = value.filter((tag) => tag !== tagToRemove);
    onChange?.(newTags);
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value.replace(/^#/, ""));
    setError(null);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addHashtag();
    }
  };

  return (
    <div className={`space-y-2 ${className}`}>
      <div className="flex flex-wrap items-center gap-1 px-3 py-2 border rounded-md text-sm shadow-sm focus-within:ring-2 ring-ring transition min-h-[42px]">
        {value.map((tag) => (
          <Badge
            key={tag}
            variant="outline"
            className="px-2 py-1 text-xs flex items-center gap-1"
          >
            #{tag}
            <button
              type="button"
              className="hover:text-red-500 focus:outline-none"
              onClick={() => removeHashtag(tag)}
            >
              <X className="w-3 h-3" />
            </button>
          </Badge>
        ))}
        <input
          type="text"
          value={inputValue}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          onBlur={onBlur}
          placeholder={placeholder}
          className="flex-1 bg-transparent outline-none min-w-[100px] text-sm"
        />
        <kbd className="hidden sm:inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground opacity-100 ">
          <span className="text-xs">↵</span> ENTER
        </kbd>
      </div>

      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  );
}
