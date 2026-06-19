import React, { useState } from 'react';
import SignupForm from '../components/SignupForm';
import BrandSection from '../components/BrandSection';

const SignupPage = ({ onSwitchPage }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSignup = async (formData) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('http://localhost:5000/api/auth/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Signup failed');
      }

      // Store token
      localStorage.setItem('token', data.token);
      
      // Redirect to dashboard or home
      window.location.href = '/dashboard';
    } catch (err) {
      setError(err.message);
      console.error('Signup error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Left Side: Visual/Brand Content (Desktop Only) */}
      <BrandSection />

      {/* Right Side: Signup Form */}
      <section className="w-full lg:w-1/2 flex items-center justify-center p-md lg:p-xl bg-background">
        <div className="w-full max-w-md space-y-lg">
          {/* Mobile Branding */}
          <div className="lg:hidden flex items-center gap-sm justify-center mb-md">
            <span className="material-symbols-outlined text-primary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>
              restaurant_menu
            </span>
            <span className="font-headline-md text-headline-md font-bold text-primary">VitalityDiet</span>
          </div>

          <div className="text-center lg:text-left">
            <h2 className="font-headline-lg text-headline-lg text-on-surface mb-xs">Create your account</h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Start your journey to a healthier you today.
            </p>
          </div>

          {error && (
            <div className="bg-error-container border border-error rounded-xl p-md">
              <p className="font-body-md text-on-error">{error}</p>
            </div>
          )}

          <SignupForm onSubmit={handleSignup} loading={loading} />

          <p className="text-center font-body-md text-body-md text-on-surface-variant mt-lg">
            Already have an account?{' '}
            <button
              onClick={() => onSwitchPage('signin')}
              className="text-primary font-bold hover:underline"
            >
              Sign In
            </button>
          </p>
        </div>
      </section>
    </>
  );
};

export default SignupPage;
