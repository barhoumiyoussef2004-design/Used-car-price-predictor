import { useState } from 'react';
import { Navigation } from '../components/Navigation';
import { CustomSelect } from '../components/CustomSelect';
import { CustomInput } from '../components/CustomInput';
import { Car, AlertCircle, CheckCircle, Loader2 } from 'lucide-react';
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
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [warning, setWarning] = useState<string | null>(null);

  const handlePredict = async () => {
    setIsLoading(true);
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
      setIsLoading(false);
    }
  };

  const requiredFields = ['year', 'manufacturer', 'model', 'condition', 'fuelType', 'vehicleType', 'odometer', 'transmission', 'drive', 'cylinders', 'titleStatus', 'state'];
  const isFormComplete = requiredFields.every(key => formData[key as keyof typeof formData]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <div className="max-w-5xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-[#e94560]/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Car className="w-8 h-8 text-[#e94560]" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-[#1a1a2e] mb-3">
            Get Your Car's Value
          </h1>
          <p className="text-gray-600 text-lg">
            Enter your vehicle details below for an instant price estimate
          </p>
        </div>

        {/* Form */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 md:p-10 mb-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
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
              placeholder="Select brand"
            />
            <CustomSelect
              label="Model"
              value={formData.model}
              onChange={(value) => setFormData({ ...formData, model: value })}
              options={carModels[formData.manufacturer] || []}
              placeholder={formData.manufacturer ? 'Select model' : 'Select brand first'}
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
              placeholder="Select fuel"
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
              placeholder="Select status"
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
            <CustomInput
              label="Odometer"
              type="number"
              value={formData.odometer}
              onChange={(value) => setFormData({ ...formData, odometer: value })}
              placeholder="50000"
              unit="miles"
            />
          </div>

          {error && (
            <div className="flex items-center gap-3 bg-red-50 border border-red-200 rounded-lg px-4 py-3 mt-6 text-red-700 text-sm">
              <AlertCircle className="w-5 h-5 shrink-0" />
              {error}
            </div>
          )}

          <button
            onClick={handlePredict}
            disabled={!isFormComplete || isLoading}
            className={`w-full mt-6 py-4 rounded-xl font-semibold text-lg transition-all ${
              isFormComplete && !isLoading
                ? 'bg-[#e94560] hover:bg-[#d63d56] text-white shadow-lg shadow-[#e94560]/30'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            {isLoading ? (
              <span className="flex items-center justify-center gap-2">
                <Loader2 className="w-5 h-5 animate-spin" />
                Analyzing...
              </span>
            ) : (
              'Get Price Estimate'
            )}
          </button>
        </div>

        {/* Result */}
        {result !== null && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <CheckCircle className="w-6 h-6 text-green-500" />
              <span className="text-gray-600 font-medium">Estimated Value</span>
            </div>
            <div className="text-5xl md:text-6xl font-bold text-[#1a1a2e] mb-6">
              ${result.toLocaleString()}
            </div>
            
            {warning && (
              <div className="flex items-start gap-3 bg-amber-50 border border-amber-200 rounded-lg px-4 py-3 text-amber-800 text-sm text-left">
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                {warning}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
