interface MeridiemButtonProps {
  meridiem: "AM" | "PM";
  handleMeridiemChange: (meridiem: "AM" | "PM") => void;
}

export default function MeridiemButton({
  meridiem,
  handleMeridiemChange,
}: MeridiemButtonProps) {
  return (
    <div className="flex ml-2 border rounded-md overflow-hidden">
      <button
        type="button"
        onClick={() => handleMeridiemChange("AM")}
        className={`px-3 py-1.5 text-xs font-medium transition-colors ${
          meridiem === "AM"
            ? "bg-blue-600 text-white"
            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
        }`}
      >
        AM
      </button>
      <button
        type="button"
        onClick={() => handleMeridiemChange("PM")}
        className={`px-3 py-1.5 text-xs font-medium transition-colors ${
          meridiem === "PM"
            ? "bg-blue-600 text-white"
            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
        }`}
      >
        PM
      </button>
    </div>
  );
}
