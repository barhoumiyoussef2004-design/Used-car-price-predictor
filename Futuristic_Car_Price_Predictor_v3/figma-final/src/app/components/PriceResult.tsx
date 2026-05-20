import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

interface PriceResultProps {
  price: number;
  year: string;
  odometer: string;
  vehicleType: string;
}

export function PriceResult({ price, year, odometer, vehicleType }: PriceResultProps) {
  const [displayPrice, setDisplayPrice] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Animate price counting up
    const duration = 2000; // 2 seconds
    const steps = 60;
    const increment = price / steps;
    let currentStep = 0;

    const interval = setInterval(() => {
      currentStep++;
      if (currentStep <= steps) {
        setDisplayPrice(Math.floor(increment * currentStep));
      } else {
        setDisplayPrice(price);
        clearInterval(interval);
      }
    }, duration / steps);

    // Animate progress bar
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 89.5) {
          clearInterval(progressInterval);
          return 89.5;
        }
        return prev + 1.5;
      });
    }, 30);

    return () => {
      clearInterval(interval);
      clearInterval(progressInterval);
    };
  }, [price]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="mt-8 space-y-6"
    >
      {/* Main Price Display */}
      <div className="text-center">
        <p className="text-[#8892a4] text-xs uppercase tracking-widest font-['Rajdhani'] mb-2">
          Estimated Market Value
        </p>
        <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          className="text-6xl font-bold font-['Orbitron'] bg-gradient-to-r from-[#00d4ff] to-[#7c3aed] bg-clip-text text-transparent"
        >
          ${displayPrice.toLocaleString()}
        </motion.div>
      </div>

      {/* Confidence Bar */}
      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <span className="text-[#8892a4] text-xs uppercase tracking-wider font-['Rajdhani']">
            Model Confidence
          </span>
          <span className="text-[#10b981] text-sm font-semibold font-['Rajdhani']">
            {progress.toFixed(1)}%
          </span>
        </div>
        <div className="h-2 bg-[#1a1d2e] rounded-full overflow-hidden border border-[#2a2d3e]">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 2, ease: 'easeOut' }}
            className="h-full bg-gradient-to-r from-[#10b981] to-[#00d4ff] rounded-full"
            style={{
              boxShadow: '0 0 10px rgba(16, 185, 129, 0.5)',
            }}
          />
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-3 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-[#1a1d2e]/50 border border-[#00d4ff]/20 rounded-lg p-4 text-center backdrop-blur-sm"
        >
          <p className="text-[#8892a4] text-xs uppercase tracking-wider font-['Rajdhani'] mb-1">
            Model Year
          </p>
          <p className="text-[#00d4ff] text-2xl font-bold font-['Orbitron']">{year}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-[#1a1d2e]/50 border border-[#00d4ff]/20 rounded-lg p-4 text-center backdrop-blur-sm"
        >
          <p className="text-[#8892a4] text-xs uppercase tracking-wider font-['Rajdhani'] mb-1">
            Mileage
          </p>
          <p className="text-[#00d4ff] text-2xl font-bold font-['Orbitron']">
            {parseInt(odometer).toLocaleString()}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-[#1a1d2e]/50 border border-[#00d4ff]/20 rounded-lg p-4 text-center backdrop-blur-sm"
        >
          <p className="text-[#8892a4] text-xs uppercase tracking-wider font-['Rajdhani'] mb-1">
            Category
          </p>
          <p className="text-[#00d4ff] text-lg font-bold font-['Orbitron']">{vehicleType}</p>
        </motion.div>
      </div>
    </motion.div>
  );
}
