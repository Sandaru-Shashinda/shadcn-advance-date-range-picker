
import { useState, useEffect, useRef } from "react";
import { Calendar, XCircle } from "lucide-react";
import { format, parse, isValid, isBefore, isAfter } from "date-fns";
import { Button } from "../ui/button";
import { Calendar as CalendarComponent } from "../ui/calendar";
import { Input } from "../ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "../ui/popover";
import DateRangePreset from "./DateRangePreset";
import {
  classNamesConstants,
  getPresetDateRange,
  presetRanges,
} from "./DateRangeConfigs";
import MonthYearSelect from "./MonthYearSelect";
import MeridiemButton from "./MeridiemButton";

export interface DateRangePickerProps {
  onChange?: (range: {
    startDate: Date;
    endDate: Date;
    preset: string | null;
  }) => void;
  defaultValue?: string;
  className?: string;
}

export default function DateRangePicker({
  onChange,
  defaultValue = "7d",
  className,
}: DateRangePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedPreset, setSelectedPreset] = useState<string | null>(defaultValue);

  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [startDateInput, setStartDateInput] = useState("");
  const [endDateInput, setEndDateInput] = useState("");

  const [startTime, setStartTime] = useState("00:00");
  const [endTime, setEndTime] = useState("11:59");
  const [startMeridiem, setStartMeridiem] = useState<"AM" | "PM">("AM");
  const [endMeridiem, setEndMeridiem] = useState<"AM" | "PM">("PM");
  const [buttonLabel, setButtonLabel] = useState("Last 7 Days");

  const startInputRef = useRef<HTMLInputElement>(null);
  const endInputRef = useRef<HTMLInputElement>(null);

  // Get the user's timezone
  const userTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  // ... rest of your component code remains exactly the same ...
  // (I'm keeping all your existing logic)

  // Initialize dates based on default value
  useEffect(() => {
    if (defaultValue) {
      const { startDate: start, endDate: end } =
        getPresetDateRange(defaultValue);

      const isHourBasedPreset = ["2h", "4h", "6h", "8h"].includes(defaultValue);

      if (!isHourBasedPreset && defaultValue !== "24h") {
        start.setHours(0, 0, 0);
      }

      setStartDate(start);
      setEndDate(end);
      setStartDateInput(format(start, "dd/MM/yyyy"));
      setEndDateInput(format(end, "dd/MM/yyyy"));

      const startHours = start.getHours();
      const endHours = end.getHours();
      setStartTime(format(start, "hh:mm"));
      setEndTime(format(end, "hh:mm"));
      setStartMeridiem(startHours >= 12 ? "PM" : "AM");
      setEndMeridiem(endHours >= 12 ? "PM" : "AM");

      const preset = presetRanges.find((p) => p.value === defaultValue);
      if (preset) setButtonLabel(preset.label);
    }
  }, [defaultValue]);

  useEffect(() => {
    if (startDate && isValid(startDate))
      setStartDateInput(format(startDate, "dd/MM/yyyy"));
  }, [startDate]);

  useEffect(() => {
    if (endDate && isValid(endDate))
      setEndDateInput(format(endDate, "dd/MM/yyyy"));
  }, [endDate]);

  const handleStartDateSelect = (date: Date | undefined) => {
    if (!date) return;
    
    date.setHours(0, 0, 0);

    if (endDate && date > endDate) {
      const newEndDate = new Date(date);
      newEndDate.setHours(23, 59, 0);
      setEndDate(newEndDate);
      setEndDateInput(format(newEndDate, "dd/MM/yyyy"));
      setEndTime("11:59");
      setEndMeridiem("PM");
    }

    setStartDate(date);
    setStartTime("00:00");
    setStartMeridiem("AM");
    setSelectedPreset(null);
  };

  const handleEndDateSelect = (date: Date | undefined) => {
    if (!date) return;
    
    date.setHours(23, 59, 0);

    if (startDate && date < startDate) {
      return;
    }

    setEndDate(date);
    setEndTime("11:59");
    setEndMeridiem("PM");
    setSelectedPreset(null);
  };

  const isStartDateDisabled = (date: Date) => {
    return endDate ? isAfter(date, endDate) : false;
  };

  const isEndDateDisabled = (date: Date) => {
    return startDate ? isBefore(date, startDate) : false;
  };

  const handleStartDateInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value;
    const filteredValue = inputValue.replace(/[^\d/]/g, "");

    let formattedValue = filteredValue;
    if (
      filteredValue.length === 2 &&
      !filteredValue.includes("/") &&
      startDateInput.length !== 3
    ) {
      formattedValue = filteredValue + "/";
    } else if (
      filteredValue.length === 5 &&
      filteredValue.split("/").length === 2 &&
      startDateInput.length !== 6
    ) {
      formattedValue = filteredValue + "/";
    }

    setStartDateInput(formattedValue);

    if (formattedValue.length === 10) {
      try {
        const parsedDate = parse(formattedValue, "dd/MM/yyyy", new Date());

        if (isValid(parsedDate)) {
          parsedDate.setHours(0, 0, 0);

          if (endDate && parsedDate > endDate) {
            const newEndDate = new Date(parsedDate);
            newEndDate.setHours(23, 59, 0);
            setEndDate(newEndDate);
            setEndDateInput(format(newEndDate, "dd/MM/yyyy"));
            setEndTime("11:59");
            setEndMeridiem("PM");
          }

          setStartDate(parsedDate);
          setStartTime("00:00");
          setStartMeridiem("AM");
        }
      } catch (error) {
        // Invalid date format
      }
    }

    setSelectedPreset(null);
  };

  const handleEndDateInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value;
    const filteredValue = inputValue.replace(/[^\d/]/g, "");

    let formattedValue = filteredValue;
    if (
      filteredValue.length === 2 &&
      !filteredValue.includes("/") &&
      endDateInput.length !== 3
    ) {
      formattedValue = filteredValue + "/";
    } else if (
      filteredValue.length === 5 &&
      filteredValue.split("/").length === 2 &&
      endDateInput.length !== 6
    ) {
      formattedValue = filteredValue + "/";
    }

    setEndDateInput(formattedValue);

    if (formattedValue?.length === 10) {
      try {
        const parsedDate = parse(formattedValue, "dd/MM/yyyy", new Date());

        if (isValid(parsedDate)) {
          parsedDate.setHours(23, 59, 0);

          if (startDate && parsedDate < startDate) {
            setEndDateInput(format(endDate || new Date(), "dd/MM/yyyy"));
            return;
          }

          setEndDate(parsedDate);
          setEndTime("11:59");
          setEndMeridiem("PM");
        }
      } catch (error) {
        // Invalid date format
      }
    }

    setSelectedPreset(null);
  };

  const handleStartTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let timeValue = e.target.value;
    timeValue = timeValue.replace(/[^\d:]/g, "");

    if (timeValue.length === 1 && parseInt(timeValue) > 1) {
      timeValue = `0${timeValue}:`;
    } else if (timeValue.length === 2 && !timeValue.includes(":")) {
      timeValue = `${timeValue}:`;
    }

    if (timeValue.length >= 5) {
      const [hoursStr, minutesStr] = timeValue.split(":");
      let hours = parseInt(hoursStr);
      const minutes = parseInt(minutesStr);

      if (hours < 1 || hours > 12 || isNaN(hours)) {
        hours = 12;
      }
      if (minutes > 59 || isNaN(minutes)) {
        timeValue = `${hours.toString().padStart(2, "0")}:00`;
      } else {
        timeValue = `${hours.toString().padStart(2, "0")}:${minutes
          .toString()
          .padStart(2, "0")}`;
      }
    }

    setStartTime(timeValue);

    if (timeValue.length === 5 && startDate) {
      const [hoursStr, minutesStr] = timeValue.split(":");
      let hours = parseInt(hoursStr);
      const minutes = parseInt(minutesStr);

      if (startMeridiem === "PM" && hours < 12) {
        hours += 12;
      } else if (startMeridiem === "AM" && hours === 12) {
        hours = 0;
      }

      const newDate = new Date(startDate);
      newDate.setHours(hours, minutes);

      if (endDate && newDate > endDate) {
        const newEndDate = new Date(newDate);
        newEndDate.setHours(23, 59, 0);
        setEndDate(newEndDate);
        setEndTime("11:59");
        setEndMeridiem("PM");
      }

      setStartDate(newDate);
    }

    setSelectedPreset(null);
  };

  const handleEndTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let timeValue = e.target.value;
    timeValue = timeValue.replace(/[^\d:]/g, "");

    if (timeValue.length === 1 && parseInt(timeValue) > 1) {
      timeValue = `0${timeValue}:`;
    } else if (timeValue.length === 2 && !timeValue.includes(":")) {
      timeValue = `${timeValue}:`;
    }

    if (timeValue.length >= 5) {
      const [hoursStr, minutesStr] = timeValue.split(":");
      let hours = parseInt(hoursStr);
      const minutes = parseInt(minutesStr);

      if (hours < 1 || hours > 12 || isNaN(hours)) {
        hours = 12;
      }
      if (minutes > 59 || isNaN(minutes)) {
        timeValue = `${hours.toString().padStart(2, "0")}:00`;
      } else {
        timeValue = `${hours.toString().padStart(2, "0")}:${minutes
          .toString()
          .padStart(2, "0")}`;
      }
    }

    setEndTime(timeValue);

    if (timeValue.length === 5 && endDate) {
      const [hoursStr, minutesStr] = timeValue.split(":");
      let hours = parseInt(hoursStr);
      const minutes = parseInt(minutesStr);

      if (endMeridiem === "PM" && hours < 12) {
        hours += 12;
      } else if (endMeridiem === "AM" && hours === 12) {
        hours = 0;
      }

      const newDate = new Date(endDate);
      newDate.setHours(hours, minutes);

      if (startDate && newDate < startDate) {
        setEndTime("11:59");
        setEndMeridiem("PM");
        const validEndDate = new Date(startDate);
        validEndDate.setHours(23, 59, 0);
        setEndDate(validEndDate);
        return;
      }

      setEndDate(newDate);
    }

    setSelectedPreset(null);
  };

  const handleStartMeridiemChange = (newMeridiem: "AM" | "PM") => {
    setStartMeridiem(newMeridiem);

    if (startDate && isValid(startDate) && startTime.length === 5) {
      const [hoursStr, minutesStr] = startTime.split(":");
      let hours = parseInt(hoursStr);
      const minutes = parseInt(minutesStr);

      let newHours;
      if (newMeridiem === "PM" && hours < 12) {
        newHours = hours + 12;
      } else if (newMeridiem === "AM" && hours === 12) {
        newHours = 0;
      } else if (newMeridiem === "AM" && hours < 12) {
        newHours = hours;
      } else if (newMeridiem === "PM" && hours === 12) {
        newHours = 12;
      } else {
        newHours = hours;
      }

      const newDate = new Date(startDate);
      newDate.setHours(newHours, minutes);

      if (isValid(newDate)) {
        if (endDate && newDate > endDate) {
          const newEndDate = new Date(newDate);
          newEndDate.setHours(23, 59, 0);
          if (isValid(newEndDate)) {
            setEndDate(newEndDate);
            setEndTime("11:59");
            setEndMeridiem("PM");
          }
        }
        setStartDate(newDate);
      }
    }

    setSelectedPreset(null);
  };

  const handleEndMeridiemChange = (newMeridiem: "AM" | "PM") => {
    setEndMeridiem(newMeridiem);

    if (endDate && isValid(endDate) && endTime.length === 5) {
      const [hoursStr, minutesStr] = endTime.split(":");
      let hours = parseInt(hoursStr);
      const minutes = parseInt(minutesStr);

      let newHours;
      if (newMeridiem === "PM" && hours < 12) {
        newHours = hours + 12;
      } else if (newMeridiem === "AM" && hours === 12) {
        newHours = 0;
      } else if (newMeridiem === "AM" && hours < 12) {
        newHours = hours;
      } else if (newMeridiem === "PM" && hours === 12) {
        newHours = 12;
      } else {
        newHours = hours;
      }

      const newDate = new Date(endDate);
      newDate.setHours(newHours, minutes);

      if (isValid(newDate)) {
        if (startDate && newDate < startDate) {
          setEndMeridiem("PM");
          const validEndDate = new Date(startDate);
          validEndDate.setHours(23, 59, 0);
          if (isValid(validEndDate)) {
            setEndDate(validEndDate);
            setEndTime("11:59");
          }
          return;
        }
        setEndDate(newDate);
      }
    }
    setSelectedPreset(null);
  };

  const handleStartMonthChange = (month: string) => {
    const newDate = startDate ? new Date(startDate) : new Date();
    newDate.setMonth(parseInt(month));

    if (!startDate) {
      newDate.setDate(1);
    }

    newDate.setHours(0, 0, 0);
    setStartDate(newDate);

    if (endDate && endDate < newDate) {
      const newEndDate = new Date(newDate);
      newEndDate.setHours(23, 59, 0);
      setEndDate(newEndDate);
      setEndTime("11:59");
      setEndMeridiem("PM");
    }
    setSelectedPreset(null);
  };

  const handleStartYearChange = (year: string) => {
    const newDate = startDate ? new Date(startDate) : new Date();
    newDate.setFullYear(parseInt(year));

    if (!startDate) {
      newDate.setDate(1);
    }

    newDate.setHours(0, 0, 0);
    setStartDate(newDate);

    if (endDate && endDate < newDate) {
      const newEndDate = new Date(newDate);
      newEndDate.setHours(23, 59, 0);
      setEndDate(newEndDate);
      setEndTime("11:59");
      setEndMeridiem("PM");
    }
    setSelectedPreset(null);
  };

  const handleEndMonthChange = (month: string) => {
    const newDate = endDate ? new Date(endDate) : new Date();
    newDate.setMonth(parseInt(month));

    if (!endDate) {
      newDate.setDate(1);
    }

    newDate.setHours(23, 59, 0);

    if (startDate && newDate < startDate) {
      return;
    }

    setEndDate(newDate);
    setEndTime("11:59");
    setEndMeridiem("PM");
    setSelectedPreset(null);
  };

  const handleEndYearChange = (year: string) => {
    const newDate = endDate ? new Date(endDate) : new Date();
    newDate.setFullYear(parseInt(year));

    if (!endDate) {
      newDate.setDate(1);
    }

    newDate.setHours(23, 59, 0);

    if (startDate && newDate < startDate) {
      return;
    }

    setEndDate(newDate);
    setEndTime("11:59");
    setEndMeridiem("PM");
    setSelectedPreset(null);
  };

  const handlePresetSelect = (preset: { value: string; label: string }) => {
    setSelectedPreset(preset.value);
    const { startDate: start, endDate: end } = getPresetDateRange(preset.value);

    const isHourBasedPreset = ["2h", "4h", "6h", "8h"].includes(preset.value);

    if (!isHourBasedPreset && preset.value !== "24h") {
      start.setHours(0, 0, 0);
    }

    setStartDate(start);
    setEndDate(end);
    setStartDateInput(format(start, "dd/MM/yyyy"));
    setEndDateInput(format(end, "dd/MM/yyyy"));

    setStartTime(format(start, "hh:mm"));
    setEndTime(format(end, "hh:mm"));

    setStartMeridiem(start.getHours() >= 12 ? "PM" : "AM");
    setEndMeridiem(end.getHours() >= 12 ? "PM" : "AM");

    setButtonLabel(preset.label);
  };

  const handleApplyCustomRange = () => {
    if (startDate && endDate) {
      const formattedStartDate = new Date(startDate);
      const formattedEndDate = new Date(endDate);

      if (presetRanges.find((p) => p.value === selectedPreset)) {
        setButtonLabel(
          presetRanges.find((p) => p.value === selectedPreset)!.label
        );
      } else {
        const formattedStart = format(formattedStartDate, "dd/MM/yyyy hh:mm a");
        const formattedEnd = format(formattedEndDate, "dd/MM/yyyy hh:mm a");
        setButtonLabel(
          `From: ${formattedStart} (${userTimezone}), To: ${formattedEnd} (${userTimezone})`
        );
      }

      if (onChange)
        onChange({
          startDate: formattedStartDate,
          endDate: formattedEndDate,
          preset: null,
        });

      setSelectedPreset(null);
      setIsOpen(false);
    }
  };

  const handleResetFilter = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();

    const defaultPreset = presetRanges.find((p) => p.value === defaultValue);
    if (defaultPreset) {
      const { startDate: start, endDate: end } =
        getPresetDateRange(defaultValue);

      const isHourBasedPreset = ["2h", "4h", "6h", "8h"].includes(defaultValue);

      if (!isHourBasedPreset && defaultValue !== "24h") {
        start.setHours(0, 0, 0);
      }

      setSelectedPreset(defaultValue);
      setStartDate(start);
      setEndDate(end);
      setStartDateInput(format(start, "dd/MM/yyyy"));
      setEndDateInput(format(end, "dd/MM/yyyy"));
      setStartTime(format(start, "hh:mm"));
      setEndTime(format(end, "hh:mm"));
      setStartMeridiem(start.getHours() >= 12 ? "PM" : "AM");
      setEndMeridiem(end.getHours() >= 12 ? "PM" : "AM");
      setButtonLabel(defaultPreset.label);

      if (onChange)
        onChange({ startDate: start, endDate: end, preset: defaultValue });
    }

    setIsOpen(false);
  };

  const handleCancel = () => setIsOpen(false);

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className={
            "flex items-center justify-between gap-2 w-full border rounded-full border-gray-200 bg-gray-50 hover:bg-gray-50"
            // className
          }
        >
          <Calendar className="h-5 w-5 text-gray-500" />
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-600">{buttonLabel}</span>
            {selectedPreset !== defaultValue && (
              <XCircle
                className="h-4 w-4 text-red-500 cursor-pointer"
                onClick={handleResetFilter}
              />
            )}
          </div>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start" sideOffset={4}>
        <div className="flex">
          <DateRangePreset
            handlePresetSelect={handlePresetSelect}
            selectedPreset={selectedPreset}
          />

          <div className="flex flex-col mt-4">
            <div className="flex border-b">
              <div className="p-2 border-r">
                <MonthYearSelect
                  month={
                    startDate ? startDate.getMonth() : new Date().getMonth()
                  }
                  year={
                    startDate
                      ? startDate.getFullYear()
                      : new Date().getFullYear()
                  }
                  onMonthChange={handleStartMonthChange}
                  onYearChange={handleStartYearChange}
                  maxDate={endDate}
                />
                <CalendarComponent
                  mode="single"
                  selected={startDate ?? undefined}
                  onSelect={handleStartDateSelect}
                  className="border-none"
                  classNames={classNamesConstants}
                  month={startDate || new Date()}
                  disabled={isStartDateDisabled}
                />
              </div>

              <div className="p-2">
                <MonthYearSelect
                  month={endDate ? endDate.getMonth() : new Date().getMonth()}
                  year={
                    endDate ? endDate.getFullYear() : new Date().getFullYear()
                  }
                  onMonthChange={handleEndMonthChange}
                  onYearChange={handleEndYearChange}
                  minDate={startDate}
                />
                <CalendarComponent
                  mode="single"
                  selected={endDate ?? undefined}
                  onSelect={handleEndDateSelect}
                  className="border-none"
                  classNames={classNamesConstants}
                  month={endDate || new Date()}
                  disabled={isEndDateDisabled}
                />
              </div>
            </div>

            <div className="px-4 pb-4 mt-4">
              <div className="flex flex-col gap-4">
                <div className="flex items-center">
                  <div className="w-24 text-sm">Start date:</div>
                  <Input
                    type="text"
                    className="w-32 h-9 text-sm"
                    value={startDateInput}
                    onChange={handleStartDateInputChange}
                    onBlur={() => {
                      if (startDate)
                        setStartDateInput(format(startDate, "dd/MM/yyyy"));
                    }}
                    placeholder="DD/MM/YYYY"
                    ref={startInputRef}
                  />
                  <div className="flex items-center ml-4">
                    <Input
                      type="text"
                      className="w-20 h-9 text-sm"
                      placeholder="hh:mm"
                      value={startTime}
                      onChange={handleStartTimeChange}
                      maxLength={5}
                    />
                    <MeridiemButton
                      meridiem={startMeridiem}
                      handleMeridiemChange={handleStartMeridiemChange}
                    />
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="w-24 text-sm">End date:</div>
                  <Input
                    type="text"
                    className="w-32 h-9 text-sm"
                    value={endDateInput}
                    onChange={handleEndDateInputChange}
                    onBlur={() => {
                      if (endDate)
                        setEndDateInput(format(endDate, "dd/MM/yyyy"));
                    }}
                    placeholder="DD/MM/YYYY"
                    ref={endInputRef}
                  />
                  <div className="flex items-center ml-4">
                    <Input
                      type="text"
                      className="w-20 h-9 text-sm"
                      placeholder="hh:mm"
                      value={endTime}
                      onChange={handleEndTimeChange}
                      maxLength={5}
                    />
                    <MeridiemButton
                      meridiem={endMeridiem}
                      handleMeridiemChange={handleEndMeridiemChange}
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-start gap-2 mt-6">
                <Button
                  onClick={handleApplyCustomRange}
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                >
                  Apply now
                </Button>
                <Button variant="outline" onClick={handleCancel}>
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}