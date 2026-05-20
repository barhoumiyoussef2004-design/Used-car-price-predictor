interface CustomInputProps {
  label: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  unit?: string;
}

export function CustomInput({ label, type = 'text', value, onChange, placeholder, unit }: CustomInputProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-gray-700">{label}</label>
      <div className="relative">
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 text-gray-900 text-sm transition-all duration-200 hover:border-[#e94560] focus:border-[#e94560] focus:ring-2 focus:ring-[#e94560]/20 focus:outline-none"
        />
        {unit && (
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-gray-500">{unit}</span>
        )}
      </div>
    </div>
  );
}
