interface DateRangePresetProps {
  handlePresetSelect: (preset: { value: string; label: string }) => void;
  selectedPreset: string | null;
}

const presetRanges = [
  { value: "2h", label: "Last 2 Hours" },
  { value: "4h", label: "Last 4 Hours" },
  { value: "6h", label: "Last 6 Hours" },
  { value: "8h", label: "Last 8 Hours" },
  { value: "24h", label: "Last 24 Hours" },
  { value: "7d", label: "Last 7 Days" },
  { value: "30d", label: "Last 30 Days" },
  { value: "90d", label: "Last 90 Days" },
];

export default function DateRangePreset({
  handlePresetSelect,
  selectedPreset,
}: DateRangePresetProps) {
  return (
    <div className="border-r p-4">
      <div className="text-sm font-medium mb-2">Quick Select</div>
      <div className="flex flex-col gap-1">
        {presetRanges.map((preset) => (
          <button
            key={preset.value}
            onClick={() => handlePresetSelect(preset)}
            className={`text-left px-3 py-2 text-sm rounded-md transition-colors ${
              selectedPreset === preset.value
                ? "bg-blue-100 text-blue-700 font-medium"
                : "hover:bg-gray-100 text-gray-700"
            }`}
          >
            {preset.label}
          </button>
        ))}
      </div>
    </div>
  )}