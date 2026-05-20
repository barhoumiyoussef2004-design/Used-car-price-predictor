interface CustomInputProps {
  label: string;
  type: 'text' | 'number';
  value: string | number;
  onChange: (value: string) => void;
  placeholder?: string;
  unit?: string;
}

export function CustomInput({ label, type, value, onChange, placeholder, unit }: CustomInputProps) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-[#00d4ff] text-xs font-semibold uppercase tracking-wider font-['Rajdhani']">
        {label}
      </label>
      <div className="relative">
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full bg-[#1a1d2e] border border-[#2a2d3e] rounded-lg px-4 py-3 text-[#f0f0f0] font-['Inter'] text-sm transition-all duration-300 hover:border-[#00d4ff]/50 focus:outline-none focus:border-[#00d4ff] focus:shadow-[0_0_15px_rgba(0,212,255,0.3)] placeholder:text-[#8892a4]"
          style={{
            boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.3)',
          }}
        />
        {unit && (
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8892a4] text-sm font-['Inter']">
            {unit}
          </span>
        )}
      </div>
    </div>
  );
}
