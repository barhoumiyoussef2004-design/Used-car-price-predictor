import { motion } from 'motion/react';
import { Navigation } from '../components/Navigation';
import { Brain, Database, BarChart3, GitBranch, Award, Target } from 'lucide-react';

export function About() {
  const features = [
    {
      icon: Database,
      title: 'Real Craigslist Data',
      description: 'Trained on 370,000+ real used car listings scraped from Craigslist across all 50 US states — actual market prices, not estimates.',
    },
    {
      icon: Brain,
      title: 'XGBoost Model',
      description: 'Powered by XGBoost, a gradient boosting algorithm trained with GPU acceleration on Kaggle. One of the most powerful ML models for tabular data.',
    },
    {
      icon: BarChart3,
      title: '89.5% Accuracy (R²)',
      description: 'The model explains 89.5% of price variance. On average, predictions are within $2,446 of the actual listing price.',
    },
    {
      icon: Target,
      title: '14 Input Features',
      description: 'Predictions use year, odometer, manufacturer, model, condition, fuel, transmission, drive type, cylinders, title status, state, region, and paint color.',
    },
    {
      icon: GitBranch,
      title: 'Log-Transform Pricing',
      description: 'Prices are log-transformed before training to handle the wide price range ($500–$100,000), then converted back for display.',
    },
    {
      icon: Award,
      title: 'Open Source Stack',
      description: 'Built with Python, XGBoost, scikit-learn, FastAPI, and React. The full training notebook is available on Kaggle.',
    },
  ];

  const timeline = [
    { year: 'Step 1', event: 'Data Collection', description: 'Downloaded 426K Craigslist listings from the Austin Reese dataset on Kaggle' },
    { year: 'Step 2', event: 'Data Cleaning', description: 'Removed outliers, imputed missing values, engineered age and price-per-mile features' },
    { year: 'Step 3', event: 'Model Training', description: 'Trained XGBoost with GPU acceleration — 4000 estimators, early stopping, learning rate 0.008' },
    { year: 'Step 4', event: 'Evaluation', description: 'Achieved R²=0.895, MAE=$2,446 on a held-out test set of 74,000 listings' },
    { year: 'Step 5', event: 'Deployment', description: 'Exported model as .pkl, served via FastAPI backend, connected to this React frontend' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white">
      <Navigation />

      <div className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Hero Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-20"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
              className="w-24 h-24 mx-auto mb-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center"
            >
              <Brain className="w-12 h-12 text-white" />
            </motion.div>

            <h1 className="text-6xl md:text-7xl font-bold mb-6 font-['Orbitron']">
              <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                About
              </span>
              <br />
              AutoValue
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto font-['Rajdhani']">
              Revolutionizing car pricing with artificial intelligence and real-time market data
            </p>
          </motion.div>

          {/* Mission Statement */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20 bg-gradient-to-br from-blue-600/10 to-purple-600/10 backdrop-blur-xl border border-blue-500/30 rounded-3xl p-12 text-center"
          >
            <h2 className="text-4xl font-bold mb-6 font-['Orbitron']">What is AutoValue?</h2>
            <p className="text-xl text-gray-300 leading-relaxed max-w-4xl mx-auto font-['Rajdhani']">
              AutoValue is a machine learning project that predicts used car prices based on real Craigslist listings. 
              It uses XGBoost trained on 370,000+ listings to give you an accurate estimated market value 
              based on the actual features of your vehicle — no guesswork, no fake formulas.
            </p>
          </motion.div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-gradient-to-br from-gray-800/40 to-gray-900/40 backdrop-blur-xl border border-gray-700/50 rounded-2xl p-8 hover:border-blue-500/50 transition-all duration-300"
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mb-6"
                >
                  <feature.icon className="w-8 h-8 text-white" />
                </motion.div>

                <h3 className="text-2xl font-bold mb-3 font-['Orbitron']">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed font-['Rajdhani']">{feature.description}</p>
              </motion.div>
            ))}
          </div>

          {/* Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <h2 className="text-5xl font-bold mb-12 text-center font-['Orbitron']">
              How It <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Works</span>
            </h2>

            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-500 to-purple-600 hidden md:block" />

              {timeline.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className={`flex items-center mb-12 ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  } flex-col`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:text-left md:pl-12'} text-center mb-4 md:mb-0`}>
                    <h3 className="text-4xl font-bold mb-2 font-['Orbitron'] bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                      {item.year}
                    </h3>
                    <h4 className="text-2xl font-bold mb-2 font-['Orbitron']">{item.event}</h4>
                    <p className="text-gray-400 font-['Rajdhani']">{item.description}</p>
                  </div>

                  {/* Timeline Dot */}
                  <motion.div
                    whileHover={{ scale: 1.3 }}
                    className="w-6 h-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full border-4 border-black z-10 hidden md:block"
                  />

                  <div className="flex-1 hidden md:block" />
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid md:grid-cols-4 gap-8"
          >
            {[
              { value: '370K+', label: 'Training Listings' },
              { value: '89.5%', label: 'Model R² Score' },
              { value: '$2,446', label: 'Avg. Error (MAE)' },
              { value: '14', label: 'Features Used' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="bg-gradient-to-br from-gray-800/40 to-gray-900/40 backdrop-blur-xl border border-gray-700/50 rounded-2xl p-8 text-center"
              >
                <p className="text-5xl font-bold mb-2 font-['Orbitron'] bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                  {stat.value}
                </p>
                <p className="text-gray-400 font-['Rajdhani']">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
