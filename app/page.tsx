import Link from 'next/link'
import Navbar from '@/app/components/Navbar'
// Example: adjust the path to where your login function actually exists
import { login } from '@/lib/auth';
export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center max-w-4xl mx-auto">
          <div className="mb-16">
            <h1 className="text-5xl font-semibold text-[#0B1F3A] mb-6 leading-tight">
              AI-Powered Order Intelligence
            </h1>
            <p className="text-xl text-[#64748B] mb-8 leading-relaxed max-w-2xl mx-auto">
              Automate order decisions, reduce risk, and streamline your fulfillment process with intelligent AI analysis.
            </p>
            
            <Link 
              href="/orders" 
              className="inline-flex items-center bg-[#0B1F3A] hover:opacity-90 text-white font-normal py-3 px-6 rounded-xl transition-all duration-200"
            >
              Go to Orders
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <div className="text-3xl mb-4">🎯</div>
              <h3 className="text-lg font-semibold text-[#0B1F3A] mb-3">Smart Risk Assessment</h3>
              <p className="text-[#64748B] leading-relaxed">
                AI analyzes customer data, order patterns, and location risk to generate accurate risk scores.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <div className="text-3xl mb-4">⚡</div>
              <h3 className="text-lg font-semibold text-[#0B1F3A] mb-3">Automated Decisions</h3>
              <p className="text-[#64748B] leading-relaxed">
                Instant decisions on Ship, Hold, Reconfirm, or Cancel based on intelligent analysis.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <div className="text-3xl mb-4">🔧</div>
              <h3 className="text-lg font-semibold text-[#0B1F3A] mb-3">Manual Override</h3>
              <p className="text-[#64748B] leading-relaxed">
                Take control with manual approval, cancellation, and retry capabilities when needed.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
