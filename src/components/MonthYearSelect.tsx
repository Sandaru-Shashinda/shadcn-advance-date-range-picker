import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";

interface MonthYearSelectProps {
  month: number;
  year: number;
  onMonthChange: (month: string) => void;
  onYearChange: (year: string) => void;
  minDate?: Date | null;
  maxDate?: Date | null;
}

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export default function MonthYearSelect({
  month,
  year,
  onMonthChange,
  onYearChange,
  minDate,
  maxDate,
}: MonthYearSelectProps) {
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 20 }, (_, i) => currentYear - 10 + i);

  return (
    <div className="flex gap-2 mb-2">
      <Select value={month.toString()} onValueChange={onMonthChange}>
        <SelectTrigger className="w-[130px] h-8 text-xs">
          <SelectValue>{months[month]}</SelectValue>
        </SelectTrigger>
        <SelectContent>
          {months.map((m, i) => (
            <SelectItem key={i} value={i.toString()} className="text-xs">
              {m}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={year.toString()} onValueChange={onYearChange}>
        <SelectTrigger className="w-[90px] h-8 text-xs">
          <SelectValue>{year}</SelectValue>
        </SelectTrigger>
        <SelectContent>
          {years.map((y) => (
            <SelectItem key={y} value={y.toString()} className="text-xs">
              {y}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}