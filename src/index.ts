// src/index.ts
export { default as DateRangePicker } from './components/DateRangePicker';
export type { DateRangePickerProps } from './components/DateRangePicker';

// Export utility functions if needed
export { getPresetDateRange, presetRanges } from './components/DateRangeConfigs';

// You can also export the sub-components if users want to use them separately
export { default as DateRangePreset } from './components/DateRangePreset';
export { default as MeridiemButton } from './components/MeridiemButton';
export { default as MonthYearSelect } from './components/MonthYearSelect';