import { ChevronDown } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface CustomSelectProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
  placeholder?: string;
}

export function CustomSelect({ label, value, onChange, options, placeholder = 'Select...' }: CustomSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const selectRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (selectRef.current && !selectRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="flex flex-col gap-2" ref={selectRef}>
      <label className="text-[#00d4ff] text-xs font-semibold uppercase tracking-wider font-['Rajdhani']">
        {label}
      </label>
      <div className="relative">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="w-full bg-[#1a1d2e] border border-[#2a2d3e] rounded-lg px-4 py-3 text-left text-[#f0f0f0] font-['Inter'] text-sm transition-all duration-300 hover:border-[#00d4ff]/50 focus:outline-none focus:border-[#00d4ff] focus:shadow-[0_0_15px_rgba(0,212,255,0.3)]"
          style={{
            boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.3)',
          }}
        >
          <span className={value ? 'text-[#f0f0f0]' : 'text-[#8892a4]'}>
            {value || placeholder}
          </span>
          <ChevronDown
            className={`absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#00d4ff] transition-transform duration-200 ${
              isOpen ? 'rotate-180' : ''
            }`}
          />
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="absolute z-50 w-full mt-2 bg-[#1a1d2e] border border-[#00d4ff]/30 rounded-lg overflow-hidden shadow-[0_8px_32px_rgba(0,212,255,0.2)] max-h-60 overflow-y-auto"
              style={{
                scrollbarWidth: 'thin',
                scrollbarColor: '#00d4ff #1a1d2e',
              }}
            >
              {options.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => {
                    onChange(option);
                    setIsOpen(false);
                  }}
                  className="w-full px-4 py-3 text-left text-sm text-[#f0f0f0] hover:bg-[#00d4ff]/10 hover:text-[#00d4ff] transition-all duration-150 font-['Inter'] border-b border-[#2a2d3e] last:border-b-0"
                >
                  {option}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
