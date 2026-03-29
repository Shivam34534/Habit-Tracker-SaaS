import React from 'react';
import { useSelector } from 'react-redux';
import { Check } from 'lucide-react';

export default function Subscription() {
  const { user } = useSelector((state) => state.auth);

  const plans = [
    {
      name: 'Free',
      price: '₹0',
      features: ['Up to 3 Habits', 'Basic Tracking', 'Community Forum Access'],
      button: 'Current Plan',
      isCurrent: user?.plan === 'free',
    },
    {
      name: 'Basic',
      price: '₹99/mo',
      features: ['Unlimited Habits', 'Basic Analytics', 'Email Reminders'],
      button: 'Upgrade to Basic',
      isCurrent: user?.plan === 'basic',
    },
    {
      name: 'Premium',
      price: '₹299/mo',
      features: ['Advanced Analytics', 'Streak Insights', 'Priority Support', 'SMS Reminders'],
      button: 'Upgrade to Premium',
      isCurrent: user?.plan === 'premium',
    },
  ];

  const handleUpgrade = (planName) => {
    // Razorpay Integration will go here
    alert(`Initiating Razorpay checkout for ${planName} plan...`);
  };

  return (
    <div className="bg-gray-50 min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-4">Invest in Your Habits</h2>
          <p className="text-xl text-gray-500">Choose a plan that fits your personal growth journey.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <div key={plan.name} className={`bg-white rounded-2xl shadow-lg border p-8 flex flex-col ${plan.name === 'Basic' ? 'border-blue-500 ring-2 ring-blue-500 relative' : 'border-gray-200'}`}>
              {plan.name === 'Basic' && (
                <span className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wide">
                  Most Popular
                </span>
              )}
              
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name} Plan</h3>
              <p className="text-4xl font-extrabold text-gray-900 mb-6">{plan.price}</p>
              
              <ul className="flex-1 space-y-4 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start">
                    <Check className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-600">{feature}</span>
                  </li>
                ))}
              </ul>

              <button 
                onClick={() => handleUpgrade(plan.name)}
                disabled={plan.isCurrent}
                className={`w-full py-4 rounded-xl font-bold text-lg transition ${
                  plan.isCurrent 
                    ? 'bg-gray-100 text-gray-500 cursor-not-allowed'
                    : plan.name === 'Basic' 
                      ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-xl shadow-blue-200'
                      : 'bg-gray-900 text-white hover:bg-gray-800'
                }`}
              >
                {plan.button}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
