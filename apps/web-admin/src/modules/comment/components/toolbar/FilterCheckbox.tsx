import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  Button,
} from "@metube/ui";
import { ChevronDown } from "lucide-react";
import { useState, useEffect } from "react";

export type FilterCheckboxOption = {
  id: string;
  label: string;
  checked: boolean;
};

interface FilterCheckboxProps {
  label: string;
  options: FilterCheckboxOption[];
  onChange: (checked: FilterCheckboxOption[]) => void;
}

const FilterCheckbox = ({ label, options, onChange }: FilterCheckboxProps) => {
  const [localOptions, setLocalOptions] = useState(options);

  const toggleOption = (id: string) => {
    const updated = localOptions.map((option) =>
      option.id === id ? { ...option, checked: !option.checked } : option
    );
    setLocalOptions(updated);
    const checked = updated.filter((opt) => opt.checked);
    onChange(checked);
  };

  useEffect(() => {
    setLocalOptions(options); // Sync when props.options change
  }, [options]);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="justify-between">
          {label}
          <ChevronDown className="h-4 w-4 opacity-50" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        {localOptions.map((option) => (
          <DropdownMenuCheckboxItem
            key={option.id}
            checked={option.checked}
            onCheckedChange={() => toggleOption(option.id)}
          >
            {option.label}
          </DropdownMenuCheckboxItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default FilterCheckbox;
