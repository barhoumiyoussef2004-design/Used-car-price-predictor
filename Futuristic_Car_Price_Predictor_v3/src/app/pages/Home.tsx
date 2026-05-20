import { Link } from 'react-router';
import { ArrowRight, Car, DollarSign, TrendingUp, Shield, Clock, BarChart3 } from 'lucide-react';
import { Navigation } from '../components/Navigation';

export function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f3460] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 25px 25px, rgba(255,255,255,0.1) 1px, transparent 0)',
            backgroundSize: '50px 50px'
          }} />
        </div>
        
        <div className="relative max-w-6xl mx-auto px-6 py-24 md:py-32">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Get an Accurate Car Price in <span className="text-[#e94560]">Seconds</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Our AI-powered valuation engine analyzes millions of real transactions to give you the most accurate car price estimate.
            </p>
            <Link to="/predictor">
              <button className="inline-flex items-center gap-2 bg-[#e94560] hover:bg-[#d63d56] text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors shadow-lg shadow-[#e94560]/30">
                Get Your Free Valuation
                <ArrowRight className="w-5 h-5" />
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a2e] mb-4">Why Use Our Valuator?</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Built with machine learning on real market data for the most accurate estimates
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: TrendingUp, title: 'AI-Powered', desc: 'Trained on millions of real car listings and sales data' },
              { icon: Clock, title: 'Instant Results', desc: 'Get your car valuation in seconds, not hours' },
              { icon: Shield, title: 'Trusted Data', desc: 'Based on actual market transactions, not estimates' },
            ].map((feature, i) => (
              <div key={i} className="bg-white rounded-xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <div className="w-14 h-14 bg-[#e94560]/10 rounded-xl flex items-center justify-center mb-6">
                  <feature.icon className="w-7 h-7 text-[#e94560]" />
                </div>
                <h3 className="text-xl font-bold text-[#1a1a2e] mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-6 bg-[#1a1a2e] text-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '500K+', label: 'Cars Analyzed' },
              { value: '98%', label: 'Accuracy Rate' },
              { value: '<2s', label: 'Response Time' },
              { value: '50+', label: 'Brands Covered' },
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-4xl md:text-5xl font-bold text-[#e94560] mb-2">{stat.value}</div>
                <div className="text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a2e] mb-4">
            Ready to Know Your Car's Worth?
          </h2>
          <p className="text-gray-600 text-lg mb-8">
            Get an instant, accurate valuation based on real market data
          </p>
          <Link to="/predictor">
            <button className="inline-flex items-center gap-2 bg-[#e94560] hover:bg-[#d63d56] text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors shadow-lg shadow-[#e94560]/30">
              Start Your Free Valuation
              <ArrowRight className="w-5 h-5" />
            </button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-gray-200">
        <div className="max-w-6xl mx-auto text-center text-gray-500 text-sm">
          Car valuation powered by machine learning. Results are estimates based on available data.
        </div>
      </footer>
    </div>
  );
}
