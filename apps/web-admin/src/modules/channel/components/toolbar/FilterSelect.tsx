import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@metube/ui";
import { channelRoute } from "../../routes";

type FilterSelectProps = {
  placeholder: string;
  options: { value: string; label: string }[];
  filterKey: string;
  defaultValue: string;
};

const FilterSelect = ({
  placeholder,
  options,
  filterKey,
  defaultValue,
}: FilterSelectProps) => {
  const nav = channelRoute.useNavigate();
  const search = channelRoute.useSearch();

  return (
    <Select
      defaultValue={defaultValue}
      onValueChange={(value) =>
        nav({
          search: {
            ...search,
            [filterKey]: value,
          },
        })
      }
    >
      <SelectTrigger className="w-[150px]">
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};

export default FilterSelect;
