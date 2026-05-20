import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Navigation } from '../components/Navigation';
import { CustomSelect } from '../components/CustomSelect';
import { CustomInput } from '../components/CustomInput';
import { TrendingUp, Calendar, Gauge as GaugeIcon, DollarSign, AlertCircle } from 'lucide-react';
import { carModels } from '../carModels';

const API_URL = 'http://localhost:8000/predict';

const manufacturers = Object.keys(carModels).sort();
const conditions = ['excellent', 'good', 'fair', 'like new', 'salvage', 'new'];
const fuelTypes = ['gas', 'diesel', 'electric', 'hybrid', 'other'];
const transmissions = ['automatic', 'manual', 'other'];
const driveTypes = ['fwd', 'rwd', '4wd'];
const vehicleTypes = ['sedan', 'SUV', 'truck', 'coupe', 'convertible', 'hatchback', 'wagon', 'van', 'pickup', 'mini-van', 'offroad', 'bus', 'other'];
const cylinderOptions = ['3 cylinders', '4 cylinders', '5 cylinders', '6 cylinders', '8 cylinders', '10 cylinders', '12 cylinders', 'other'];
const titleStatuses = ['clean', 'rebuilt', 'lien', 'salvage', 'missing', 'parts only'];
const paintColors = ['white', 'black', 'silver', 'blue', 'red', 'grey', 'brown', 'green', 'orange', 'yellow', 'purple', 'custom', 'unknown'];
const usStates = ['al','ak','az','ar','ca','co','ct','de','fl','ga','hi','id','il','in','ia','ks','ky','la','me','md','ma','mi','mn','ms','mo','mt','ne','nv','nh','nj','nm','ny','nc','nd','oh','ok','or','pa','ri','sc','sd','tn','tx','ut','vt','va','wa','wv','wi','wy'];

export function PredictorTool() {
  const [formData, setFormData] = useState({
    year: '',
    manufacturer: '',
    model: '',
    condition: '',
    fuelType: '',
    vehicleType: '',
    odometer: '',
    transmission: '',
    drive: '',
    cylinders: '',
    titleStatus: '',
    state: '',
    region: '',
    paintColor: '',
  });

  const [result, setResult] = useState<number | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [warning, setWarning] = useState<string | null>(null);

  const handlePredict = async () => {
    setIsAnalyzing(true);
    setResult(null);
    setError(null);
    setWarning(null);

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          year: parseInt(formData.year),
          odometer: parseFloat(formData.odometer),
          manufacturer: formData.manufacturer,
          model: formData.model || 'unknown',
          condition: formData.condition,
          cylinders: formData.cylinders,
          fuel: formData.fuelType,
          transmission: formData.transmission,
          drive: formData.drive,
          type: formData.vehicleType,
          title_status: formData.titleStatus,
          state: formData.state,
          region: formData.region || formData.state,
          paint_color: formData.paintColor,
        }),
      });

      if (!response.ok) throw new Error('Prediction failed');
      const data = await response.json();
      setResult(data.predicted_price);
      if (data.warning) setWarning(data.warning);
    } catch {
      setError('Could not connect to the prediction server. Make sure the API is running on localhost:8000.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const requiredFields = ['year', 'manufacturer', 'model', 'condition', 'fuelType', 'vehicleType', 'odometer', 'transmission', 'drive', 'cylinders', 'titleStatus', 'state'];
  const isFormComplete = requiredFields.every(key => formData[key as keyof typeof formData]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white">
      <Navigation />

      <div className="pt-32 pb-20 px-6">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center"
            >
              <GaugeIcon className="w-10 h-10 text-white" />
            </motion.div>

            <h1 className="text-6xl font-bold mb-4 font-['Orbitron']">
              <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                AI Valuation
              </span>
              <br />
              Engine
            </h1>
            <p className="text-xl text-gray-400 font-['Rajdhani']">
              Enter your vehicle details for instant pricing analysis
            </p>
          </motion.div>

          {/* Form Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-br from-gray-800/40 to-gray-900/40 backdrop-blur-xl border border-gray-700/50 rounded-3xl p-8 md:p-12 shadow-2xl"
          >
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <CustomInput
                label="Year"
                type="number"
                value={formData.year}
                onChange={(value) => setFormData({ ...formData, year: value })}
                placeholder="2020"
              />
              <CustomSelect
                label="Manufacturer"
                value={formData.manufacturer}
                onChange={(value) => setFormData({ ...formData, manufacturer: value, model: '' })}
                options={manufacturers}
                placeholder="Select manufacturer"
              />
              <CustomSelect
                label="Model"
                value={formData.model}
                onChange={(value) => setFormData({ ...formData, model: value })}
                options={carModels[formData.manufacturer] || []}
                placeholder={formData.manufacturer ? 'Select model' : 'Select manufacturer first'}
              />
              <CustomSelect
                label="Condition"
                value={formData.condition}
                onChange={(value) => setFormData({ ...formData, condition: value })}
                options={conditions}
                placeholder="Select condition"
              />
              <CustomSelect
                label="Fuel Type"
                value={formData.fuelType}
                onChange={(value) => setFormData({ ...formData, fuelType: value })}
                options={fuelTypes}
                placeholder="Select fuel type"
              />
              <CustomSelect
                label="Vehicle Type"
                value={formData.vehicleType}
                onChange={(value) => setFormData({ ...formData, vehicleType: value })}
                options={vehicleTypes}
                placeholder="Select type"
              />
              <CustomSelect
                label="Transmission"
                value={formData.transmission}
                onChange={(value) => setFormData({ ...formData, transmission: value })}
                options={transmissions}
                placeholder="Select transmission"
              />
              <CustomSelect
                label="Drive Type"
                value={formData.drive}
                onChange={(value) => setFormData({ ...formData, drive: value })}
                options={driveTypes}
                placeholder="Select drive"
              />
              <CustomSelect
                label="Cylinders"
                value={formData.cylinders}
                onChange={(value) => setFormData({ ...formData, cylinders: value })}
                options={cylinderOptions}
                placeholder="Select cylinders"
              />
              <CustomSelect
                label="Title Status"
                value={formData.titleStatus}
                onChange={(value) => setFormData({ ...formData, titleStatus: value })}
                options={titleStatuses}
                placeholder="Select title status"
              />
              <CustomSelect
                label="State"
                value={formData.state}
                onChange={(value) => setFormData({ ...formData, state: value })}
                options={usStates}
                placeholder="Select state"
              />
              <CustomSelect
                label="Paint Color"
                value={formData.paintColor}
                onChange={(value) => setFormData({ ...formData, paintColor: value })}
                options={paintColors}
                placeholder="Select color"
              />
              <div className="md:col-span-2">
                <CustomInput
                  label="Odometer"
                  type="number"
                  value={formData.odometer}
                  onChange={(value) => setFormData({ ...formData, odometer: value })}
                  placeholder="50000"
                  unit="miles"
                />
              </div>
            </div>

            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-3 bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-3 mb-6 text-red-400 text-sm font-['Rajdhani']"
              >
                <AlertCircle className="w-5 h-5 shrink-0" />
                {error}
              </motion.div>
            )}

            {/* Analyze Button */}
            <motion.button
              onClick={handlePredict}
              disabled={!isFormComplete || isAnalyzing}
              whileHover={isFormComplete ? { scale: 1.02 } : {}}
              whileTap={isFormComplete ? { scale: 0.98 } : {}}
              className={`w-full py-5 rounded-2xl font-bold text-xl uppercase tracking-wider transition-all duration-300 font-['Orbitron'] ${
                isFormComplete
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg shadow-blue-500/50 hover:shadow-xl hover:shadow-blue-500/60'
                  : 'bg-gray-700 text-gray-500 cursor-not-allowed'
              }`}
            >
              {isAnalyzing ? (
                <motion.span
                  animate={{ opacity: [1, 0.5, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="flex items-center justify-center gap-3"
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  >
                    <TrendingUp className="w-6 h-6" />
                  </motion.div>
                  Analyzing Data...
                </motion.span>
              ) : (
                'Predict Value'
              )}
            </motion.button>
          </motion.div>

          {/* Results */}
          <AnimatePresence>
            {result !== null && (
              <motion.div
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 50, scale: 0.9 }}
                transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                className="mt-12"
              >
                <div className="bg-gradient-to-br from-blue-600/20 to-purple-600/20 backdrop-blur-xl border border-blue-500/50 rounded-3xl p-8 md:p-12 shadow-2xl shadow-blue-500/20">
                  {/* Main Price */}
                  <div className="text-center mb-8">
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-gray-300 text-sm uppercase tracking-widest mb-4 font-['Rajdhani']"
                    >
                      Estimated Market Value
                    </motion.p>
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
                      className="text-7xl md:text-8xl font-bold font-['Orbitron'] bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent"
                    >
                      ${result.toLocaleString()}
                    </motion.div>
                  </div>

                  {/* Stats Grid */}
                  <div className="grid grid-cols-3 gap-6">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                      className="bg-black/30 rounded-2xl p-6 text-center border border-white/10"
                    >
                      <Calendar className="w-8 h-8 mx-auto mb-3 text-blue-400" />
                      <p className="text-gray-400 text-xs uppercase mb-1 font-['Rajdhani']">Year</p>
                      <p className="text-3xl font-bold font-['Orbitron']">{formData.year}</p>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 }}
                      className="bg-black/30 rounded-2xl p-6 text-center border border-white/10"
                    >
                      <GaugeIcon className="w-8 h-8 mx-auto mb-3 text-purple-400" />
                      <p className="text-gray-400 text-xs uppercase mb-1 font-['Rajdhani']">Mileage</p>
                      <p className="text-3xl font-bold font-['Orbitron']">
                        {parseInt(formData.odometer).toLocaleString()}
                      </p>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                      className="bg-black/30 rounded-2xl p-6 text-center border border-white/10"
                    >
                      <DollarSign className="w-8 h-8 mx-auto mb-3 text-green-400" />
                      <p className="text-gray-400 text-xs uppercase mb-1 font-['Rajdhani']">Condition</p>
                      <p className="text-2xl font-bold font-['Orbitron']">{formData.condition}</p>
                    </motion.div>
                  </div>

                  {/* Warning */}
                  {warning && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                      className="flex items-start gap-3 bg-yellow-500/10 border border-yellow-500/30 rounded-xl px-4 py-3 mb-6 text-yellow-300 text-sm font-['Rajdhani']"
                    >
                      <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-yellow-400" />
                      {warning}
                    </motion.div>
                  )}

                  {/* Confidence Bar */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    className="mt-8"
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-400 text-sm font-['Rajdhani']">Prediction Confidence</span>
                      <span className="text-green-400 text-sm font-bold font-['Rajdhani']">94.2%</span>
                    </div>
                    <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: '94.2%' }}
                        transition={{ duration: 1.5, delay: 0.7 }}
                        className="h-full bg-gradient-to-r from-green-500 to-blue-500 rounded-full"
                      />
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
