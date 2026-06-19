import { useState, useMemo } from 'react';

// ============================================================================
// LANDING PAGE COMPONENTS
// ============================================================================

const Navigation = ({ onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigationLinks = [
    { label: 'Features', href: '#features' },
    { label: 'Testimonials', href: '#testimonials' },
  ];

  const handleGetStarted = () => {
    if (onNavigate) {
      onNavigate('signup');
    } else {
      window.location.href = '/signup';
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-surface/80 backdrop-blur-md dark:bg-surface-container/80 shadow-sm">
      <nav className="max-w-container-max mx-auto px-lg py-md flex justify-between items-center">
        <button
          onClick={() => onNavigate && onNavigate('landing')}
          className="font-headline-md text-headline-md font-bold text-primary dark:text-primary-fixed hover:opacity-80 transition-opacity cursor-pointer"
        >
          VitalityDiet
        </button>

        <div className="hidden md:flex items-center gap-lg">
          {navigationLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors"
            >
              {link.label}
            </a>
          ))}
          <button 
            onClick={handleGetStarted}
            className="bg-primary text-on-primary font-label-md px-md py-sm rounded-full hover:opacity-90 transition-all active:scale-95 duration-150 shadow-md"
            style={{ boxShadow: '0px 15px 40px rgba(46, 204, 113, 0.15)' }}
          >
            Get Started
          </button>
        </div>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-primary"
        >
          <span className="material-symbols-outlined">
            {mobileMenuOpen ? 'close' : 'menu'}
          </span>
        </button>
      </nav>

      {mobileMenuOpen && (
        <div className="md:hidden bg-surface border-t border-outline-variant">
          <nav className="flex flex-col p-md gap-md">
            {navigationLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-body-md text-body-md text-on-surface hover:text-primary transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <button 
              onClick={() => {
                handleGetStarted();
                setMobileMenuOpen(false);
              }}
              className="bg-primary text-on-primary font-label-md px-md py-sm rounded-full hover:opacity-90 transition-all w-full"
            >
              Get Started
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};

const HeroSection = ({ onNavigate }) => {
  return (
    <section className="relative overflow-hidden pt-xl pb-lg">
      <div className="max-w-container-max mx-auto px-lg grid grid-cols-1 lg:grid-cols-2 gap-xl items-center">
        <div className="z-10">
          <h1 className="font-headline-xl text-headline-xl text-on-background mb-md leading-tight">
            Your Personal Path to{' '}
            <span className="text-primary">Vitality</span>
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant mb-lg max-w-lg">
            Transform your health with precision nutrition. Our AI-driven concierge crafts a
            lifestyle plan as unique as your DNA, ensuring sustainable wellness and vibrant energy.
          </p>

          <div className="flex flex-col sm:flex-row gap-md">
            <button
              onClick={() => onNavigate && onNavigate('signup')}
              className="bg-primary text-on-primary font-label-md px-lg py-md rounded-full hover:opacity-90 transition-all active:scale-95 duration-150"
              style={{ boxShadow: '0px 15px 40px rgba(46, 204, 113, 0.15)' }}
            >
              Create My Diet Plan
            </button>
            <button className="border-2 border-primary text-primary font-label-md px-lg py-md rounded-full hover:bg-primary-container/10 transition-all">
              How It Works
            </button>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -top-10 -right-10 w-64 h-64 bg-primary-container/20 rounded-full blur-3xl"></div>

          <div className="relative z-10 rounded-[32px] overflow-hidden shadow-2xl transform hover:rotate-0 transition-transform duration-500 rotate-3">
            <img
              className="w-full aspect-[4/5] object-cover"
              data-alt="A premium, high-end lifestyle photograph of a professional woman in bright, minimalist fitness attire standing in a sun-drenched, modern kitchen. She is holding a vibrant green smoothie, smiling confidently toward the camera."
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAN6_YYeCbzKc01F9FeeyxeW2WaXk1-tKYAxrgwHkeBe4h2zzKAj6hhbu3BVBvZrG4IHGwpmNSoKpwYTboRl9zN_m0fuZBIx0cidT0ncD4GgKh1Y-zUr1h9yIi9YDJiU-q3qbVYQmRzVCquFz1cqEZPEDxZrevOYFUx9QuxWiq3s_miFXOVSXSqJnbnsTXPOg09sRM1bCI4bLdrD0VZO7Ks3AxHpJcwlJMyyH327zgM3F69ARn6-5YCBkwzu8jdAzBJH1wPVjVVadGm"
              alt="Woman with green smoothie"
            />
          </div>

          <div
            className="absolute bottom-10 -left-10 z-20 p-md rounded-xl flex items-center gap-md animate-bounce"
            style={{
              background: 'rgba(255, 255, 255, 0.8)',
              backdropFilter: 'blur(12px)',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              boxShadow: '0px 10px 30px rgba(0, 0, 0, 0.04)',
            }}
          >
            <div className="bg-primary-container p-sm rounded-full text-on-primary-container">
              <span className="material-symbols-outlined">bolt</span>
            </div>
            <div>
              <p className="font-label-sm text-label-sm text-on-surface-variant">Metabolic Score</p>
              <p className="font-headline-md text-headline-md text-primary font-bold">94%</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const FeatureCard = ({
  icon,
  title,
  description,
  tags = [],
  progress = null,
  progressLabel = '',
  hasCheckmark = false,
  checkmarkLabel = '',
}) => {
  return (
    <div
      className="bg-surface-container-lowest p-lg rounded-[24px] group hover:-translate-y-2 transition-all duration-300"
      style={{ boxShadow: '0px 10px 30px rgba(0, 0, 0, 0.04)' }}
    >
      <div className="w-12 h-12 bg-secondary-container rounded-xl flex items-center justify-center text-primary mb-md group-hover:bg-primary group-hover:text-on-primary transition-colors">
        <span className="material-symbols-outlined">{icon}</span>
      </div>

      <h3 className="font-headline-md text-headline-md mb-sm">{title}</h3>

      <p className="font-body-md text-body-md text-on-surface-variant mb-md">{description}</p>

      {tags.length > 0 && (
        <div className="flex flex-wrap gap-xs">
          {tags.map((tag) => (
            <span
              key={tag}
              className="bg-secondary-container text-on-secondary-container text-[10px] px-sm py-1 rounded-full font-bold"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {progress !== null && (
        <div className="mt-md space-y-xs">
          <div className="relative h-2 bg-outline-variant rounded-full overflow-hidden">
            <div
              className="absolute left-0 top-0 h-full bg-primary rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-[12px] font-bold text-primary">{progressLabel}</p>
        </div>
      )}

      {hasCheckmark && (
        <div className="mt-md flex items-center gap-sm">
          <span className="material-symbols-outlined text-primary-container">check_circle</span>
          <span className="font-label-sm text-label-sm text-on-surface">{checkmarkLabel}</span>
        </div>
      )}
    </div>
  );
};

const FeaturesSection = () => {
  const features = [
    {
      icon: 'restaurant_menu',
      title: 'AI Meal Planning',
      description: 'Dynamic menus that adapt to your cravings, schedule, and nutritional targets in real-time.',
      tags: ['KETO', 'PALEO', 'VEGAN'],
    },
    {
      icon: 'insights',
      title: 'Real-time Progress',
      description: 'Interactive biometric charts visualize your transformation with medical-grade clarity.',
      progress: 75,
      progressLabel: '75% Weight Goal Reached',
    },
    {
      icon: 'psychology',
      title: 'Nutrition Analysis',
      description: 'Deep-dive insights into your micronutrient balance and metabolic efficiency.',
      hasCheckmark: true,
      checkmarkLabel: 'Scientific Backing',
    },
  ];

  return (
    <section id="features" className="py-xl bg-surface-container-low">
      <div className="max-w-container-max mx-auto px-lg">
        <div className="text-center mb-xl">
          <h2 className="font-headline-lg text-headline-lg text-on-background mb-sm">
            Scientific Precision, Human Warmth
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl mx-auto">
            Discover the tools designed to make your journey to peak health both effortless and
            effective.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
};

const TestimonialCard = ({ rating = 5, text, name, achievement, image }) => {
  return (
    <div
      className="bg-white p-lg rounded-[24px] border border-outline-variant/30"
      style={{ boxShadow: '0px 10px 30px rgba(0, 0, 0, 0.04)' }}
    >
      <div className="flex gap-1 mb-md text-primary">
        {Array.from({ length: rating }).map((_, i) => (
          <span
            key={i}
            className="material-symbols-outlined text-primary"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            star
          </span>
        ))}
      </div>

      <p className="font-body-md text-body-md italic text-on-surface mb-lg">{text}</p>

      <div className="flex items-center gap-md">
        <div className="w-12 h-12 rounded-full overflow-hidden">
          <img
            className="w-full h-full object-cover"
            src={image}
            alt={name}
          />
        </div>
        <div>
          <h4 className="font-label-md text-label-md">{name}</h4>
          <p className="font-label-sm text-label-sm text-on-surface-variant">{achievement}</p>
        </div>
      </div>
    </div>
  );
};

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      rating: 5,
      text: '"VitalityDiet completely changed how I look at food. It\'s not just a diet; it\'s like having a world-class nutritionist in my pocket at all times."',
      name: 'Alex Johnson',
      achievement: 'Lost 22 lbs in 3 months',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCyswfGYqIB9ueXEzO9aMK6GE1G6ZDTMD-dXDr4szGYip_j-gMiTCUA2DM9nanjN889-8aM7ZqriZ4PcNfScRhyrOQpmk6zB4hzWTnmwgn4Wax7hWcuZsrsSk7hTHxtyTyjLZcGelGup1dbxw5k78GHYRv0AtAbU67zAEt7fo9hJC5D9nw5C55L1GJK5mPwBMliigBpuybIATTo8WHeZP7szEY3wxAD4VtO1zlsbhPhjUfOwczITA-rOMwJKfDzzcUWAkzSiPQ1J3n8',
    },
    {
      rating: 5,
      text: '"The AI Meal Planning is scarily accurate. It knows exactly what I like and keeps me energized through my long work days. Truly a premium experience."',
      name: 'Sarah Chen',
      achievement: 'Improved Metabolic Health',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDMlUE2glKN9CirDXxqbgWPZj7JO1zSkilmHfp7_GXotT78q5QR2oy5_ytwVfiXUXbel1bH-SSf0MLlLDbde_xAtaTkyp17qcxD5Qu8vwiTCA9CKVBmfa9M6ALKxJfQtacrLNz4sssF39SVF0krMcati08GmOZXmtJtFyuZMqoRJbT7I1toq71PxCIpzLuxLUaGaBPodU_or2d9l7lr39B5Qbob8IH9jyB0KLlhePbsud-N_iV9MMO2b-55fwLO_1jww9N3vOzN66Wq',
    },
    {
      rating: 5,
      text: '"The interface is so calm and clean. I actually enjoy tracking my progress because the UI feels like a premium digital concierge."',
      name: 'Marcus Rivera',
      achievement: 'Marathon Runner',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAEhhwIp-kGzA5cnZ981tENoxXxGKZEJW5BbxTz10-zAlckStQI7warACS2qvvGeVRadxDZw_RYqmxpmWTZ78dqPpOogByiCp8MNxSv0HZ9ODR6Xz8QhDiSFTHTNWQWN8qvg5JqcwJaet559yF3XzmGe1tx1trRFOioNG7ziinrWIyw9xwvaUNbF0-vFm-4Caxx7l87Y1WK4j_kfra5OR-BRSAiwNYEw8p84Gqlw9Nuqz0d_i1VOovvXZUEfrAGCvW5dGAz_PSpN2en',
    },
  ];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="testimonials" className="py-xl">
      <div className="max-w-container-max mx-auto px-lg">
        <div className="flex flex-col md:flex-row justify-between items-end mb-xl gap-md">
          <div className="max-w-xl">
            <span className="text-primary font-label-md tracking-widest uppercase">Success Stories</span>
            <h2 className="font-headline-lg text-headline-lg mt-sm">Real People, Remarkable Results</h2>
          </div>

          <div className="flex gap-sm">
            <button
              onClick={handlePrev}
              className="w-12 h-12 border-2 border-outline-variant rounded-full flex items-center justify-center text-on-surface-variant hover:border-primary hover:text-primary transition-all"
            >
              <span className="material-symbols-outlined">arrow_back</span>
            </button>
            <button
              onClick={handleNext}
              className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-on-primary hover:opacity-90 transition-all shadow-md"
            >
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`transition-all duration-500 ${
                index === currentIndex ? 'block' : 'hidden md:block'
              }`}
            >
              <TestimonialCard {...testimonial} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CTASection = ({ onNavigate }) => {
  return (
    <section className="py-xl">
      <div className="max-w-container-max mx-auto px-lg">
        <div
          className="bg-primary rounded-[48px] p-lg md:p-xl relative overflow-hidden text-center text-on-primary"
          style={{
            backgroundImage: 'url("https://www.transparenttextures.com/patterns/cubes.png")',
          }}
        >
          <div className="relative z-10">
            <h2 className="font-headline-xl text-headline-xl mb-md">Ready to start your journey?</h2>
            <p className="font-body-lg text-body-lg mb-xl max-w-2xl mx-auto opacity-90">
              Join 50,000+ members who have revolutionized their relationship with health and
              nutrition.
            </p>
            <button
              onClick={() => onNavigate && onNavigate('signup')}
              className="bg-on-primary text-primary font-headline-md px-xl py-md rounded-full hover:bg-primary-container transition-all active:scale-95"
              style={{ boxShadow: '0px 10px 30px rgba(0, 0, 0, 0.2)' }}
            >
              Create My Diet Plan
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  const socialLinks = [
    { icon: 'public', label: 'Website' },
    { icon: 'share', label: 'Share' },
    { icon: 'alternate_email', label: 'Email' },
  ];

  const productLinks = [
    { label: 'Features', href: '#' },
    { label: 'Meal Plans', href: '#' },
    { label: 'Pricing', href: '#' },
  ];

  const supportLinks = [
    { label: 'Contact', href: '#' },
    { label: 'Help Center', href: '#' },
    { label: 'Privacy Policy', href: '#' },
  ];

  const legalLinks = [
    { label: 'Terms of Service', href: '#' },
    { label: 'Sitemap', href: '#' },
  ];

  return (
    <footer className="w-full py-lg px-lg mt-xl grid grid-cols-1 md:grid-cols-3 gap-lg max-w-container-max mx-auto bg-surface-container-highest dark:bg-inverse-surface">
      <div className="space-y-md">
        <div className="font-headline-md text-headline-md text-primary">VitalityDiet</div>
        <p className="font-label-sm text-label-sm text-on-surface-variant">
          Premium health solutions for the modern individual. Scientific precision, aesthetic warmth.
        </p>
        <div className="flex gap-md">
          {socialLinks.map((social) => (
            <button
              key={social.label}
              className="text-on-surface-variant hover:text-primary cursor-pointer transition-colors"
              title={social.label}
            >
              <span className="material-symbols-outlined">{social.icon}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-md">
        <div className="flex flex-col gap-sm">
          <h5 className="font-label-md text-label-md text-on-surface">Product</h5>
          {productLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-label-sm text-label-sm text-on-surface-variant hover:text-on-surface hover:underline"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex flex-col gap-sm">
          <h5 className="font-label-md text-label-md text-on-surface">Support</h5>
          {supportLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-label-sm text-label-sm text-on-surface-variant hover:text-on-surface hover:underline"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>

      <div className="flex flex-col items-start md:items-end justify-between">
        <div className="text-on-surface-variant font-label-sm text-label-sm text-left md:text-right">
          © 2024 VitalityDiet. Premium Health Solutions.
        </div>
        <div className="flex gap-md mt-md">
          {legalLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-label-sm text-label-sm text-on-surface-variant hover:text-on-surface cursor-pointer"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

const LandingPage = ({ onNavigate }) => {
  return (
    <>
      <Navigation onNavigate={onNavigate} />
      <main className="pt-xl">
        <HeroSection onNavigate={onNavigate} />
        <FeaturesSection />
        <TestimonialsSection />
        <CTASection onNavigate={onNavigate} />
      </main>
      <Footer />
    </>
  );
};

// ============================================================================
// FORM & AUTH COMPONENTS
// ============================================================================

const SocialSignIn = () => {
  const handleGoogleSignIn = () => {
    console.log('Google Sign In clicked');
  };

  const handleAppleSignIn = () => {
    console.log('Apple Sign In clicked');
  };

  return (
    <div className="grid grid-cols-2 gap-sm">
      <button
        onClick={handleGoogleSignIn}
        className="flex items-center justify-center gap-sm py-sm px-md rounded-xl border border-outline-variant bg-surface hover:bg-surface-variant transition-all duration-200 group active:scale-95"
        type="button"
      >
        <svg className="w-5 h-5" viewBox="0 0 24 24">
          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" />
          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
        </svg>
        <span className="font-label-md text-label-md">Google</span>
      </button>

      <button
        onClick={handleAppleSignIn}
        className="flex items-center justify-center gap-sm py-sm px-md rounded-xl border border-outline-variant bg-surface hover:bg-surface-variant transition-all duration-200 group active:scale-95"
        type="button"
      >
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.05 20.28c-.98.95-2.05 1.72-3.23 1.72-1.14 0-1.55-.71-2.91-.71-1.39 0-1.85.71-2.92.71-1.13 0-2.31-.85-3.34-1.87C2.56 18.06 1 14.94 1 12.06c0-4.66 3.03-7.12 5.95-7.12 1.54 0 2.8.96 3.73.96.9 0 2.37-1.12 4.19-1.12 1.48 0 3.86.54 5.31 2.65-.12.08-3.11 1.82-3.11 5.39 0 4.28 3.76 5.8 3.81 5.83-.04.12-.59 2.05-1.88 3.63zM15.47 1c.01 0 .01 0 0 0 .1 1.76-.62 3.48-1.74 4.81-.97 1.16-2.58 2.04-4.22 1.95.01-1.63.78-3.35 1.75-4.51C12.35 1.95 14.07 1.07 15.47 1z" />
        </svg>
        <span className="font-label-md text-label-md">Apple</span>
      </button>
    </div>
  );
};

const FormDivider = () => {
  return (
    <div className="relative py-base">
      <div className="absolute inset-0 flex items-center">
        <div className="w-full border-t border-outline-variant" />
      </div>
      <div className="relative flex justify-center">
        <span className="px-md bg-background text-label-sm text-on-surface-variant uppercase tracking-widest">
          Or continue with
        </span>
      </div>
    </div>
  );
};

const PasswordToggle = ({
  id = 'password',
  value,
  show,
  onToggle,
  onChange,
  error,
  placeholder = '••••••••',
}) => {
  return (
    <div className="relative group">
      <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors">
        lock
      </span>
      <input
        className={`w-full pl-12 pr-12 py-3 bg-surface border rounded-xl font-body-md text-body-md text-on-surface placeholder:text-outline-variant input-focus-ring focus:border-primary transition-all duration-200 ${
          error ? 'border-error' : 'border-outline-variant'
        }`}
        id={id}
        placeholder={placeholder}
        required
        type={show ? 'text' : 'password'}
        value={value}
        onChange={onChange}
      />
      <button
        className="absolute right-4 top-1/2 -translate-y-1/2 text-outline hover:text-primary transition-colors"
        onClick={onToggle}
        type="button"
      >
        <span className="material-symbols-outlined">
          {show ? 'visibility_off' : 'visibility'}
        </span>
      </button>
    </div>
  );
};

const BrandSection = () => {
  return (
    <section className="hidden lg:flex lg:w-1/2 relative bg-primary-fixed overflow-hidden items-center justify-center">
      <div className="absolute inset-0 z-0">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuCujUobF62iHQK1DSFRNAnH2I8sBBqV-N9q2wGjSYVg0Y-_IO4H3ToJiB_O-Eos2c3fsBRX0J94impB7-_wVTDQq31L4PQQ1vj84cnkOuE4TgZ93By4T3xDkeY0nnqMV6Gc8uw4dcC-5TZlqq02wd9Qm74l3ttpMMxApoekuBkfItCsdDUWDm5wQia2GNF4YjBkMRt-15xIPa7iV3MOUXW6ZcZhzZ3fADmpsSJx8sNplrhzdszyZswsdxjLpblvmyW43iaUzah9s74T')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
      </div>

      <div className="relative z-10 p-xl max-w-lg text-white">
        <div className="flex items-center gap-sm mb-md">
          <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>
            restaurant_menu
          </span>
          <h1 className="font-headline-xl text-headline-xl font-extrabold tracking-tight">
            VitalityDiet
          </h1>
        </div>

        <p className="font-body-lg text-body-lg mb-lg opacity-90 leading-relaxed">
          Elevate your wellness journey with our premium digital concierge. Science-backed nutrition,
          personalized just for you.
        </p>

        <div className="flex items-center gap-md">
          <div className="flex -space-x-4">
            <div className="w-12 h-12 rounded-full border-2 border-white overflow-hidden bg-surface-container">
              <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAlA07IO2JVrw5U7JVDYi0Dx6L4yLKWqjQd2nnebVvcTA4zEPIdVY119P9MJgMgfNv9jX-G5FwKxtfAsRX4mXGz1V_qigrRH_lJ6xsuO5leDMlglpH2N-TcN5oxF7s1JA1qIDs2o9aTHoudQUgMP-_YA5p9qcERmyN9TWrDtbVz1zv-gh3OmwD4DOYXNrvNK2a9vn9VJdtiP8O3q3VjIuljiGKcAIG-91fb93lBAP25uPzF3-TmQScyqEVaIi9mYeH5q8XRps0efs3x" alt="User" />
            </div>
            <div className="w-12 h-12 rounded-full border-2 border-white overflow-hidden bg-surface-container">
              <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA0FGBXKHOzpaAdwMW5I-LzEyozQD5_WoZJ1gnqq2mCoNpe8LN9d1ktH24ACp6eV6Gln6kjZydRt-ZW2L3Rif5VDTMI1iwGInxuf1luj3AhbDZexufsF6IK2psCwVLtgvwRx_qykcYPzEf054ftqcUchBoLEF_c2_LXjnn3PFoyAJW9bYcyWwa7oioRPi2VOjkVBqvKL3mVSX7lg_X4zUWgXQ78Sz5MO-llRBTn6l4Se3P15uUENXUWjavVMtxGKYD7MWJ8NLf_5iB4" alt="User" />
            </div>
            <div className="w-12 h-12 rounded-full border-2 border-white overflow-hidden bg-surface-container">
              <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDbyljw-5iCdxYKhc4fFu4zBPeUQ1dlIWUf9umi1xw8XivrWVAp5JT1xsE5WL3ZY403hH8I5cGM3w3z2i7NFNS2ycP8AhtwfNqYKAK9tabA566fsbmgx26zAO8_rM94EA_jJlKiv3TouylLxarZQ4gfyBBmvvIWSNklAFYyhG1pag2eWOOjcutMa4EWCJYt9oit2lpXPeBerXcLwnA6l6R_lvN1pTD-J0dIyEBxrmVI5VfbEAMjjR2eKp8sC4D_7NdMZAikRTsQS58U" alt="User" />
            </div>
          </div>
          <span className="font-label-md text-label-md">Join 15k+ health enthusiasts</span>
        </div>
      </div>
    </section>
  );
};

const SignupForm = ({ onSubmit, loading }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [termsAccepted, setTermsAccepted] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }

    if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      newErrors.email = 'Valid email is required';
    }

    if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (!termsAccepted) {
      newErrors.terms = 'You must accept the terms and privacy policy';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));
    if (errors[id]) {
      setErrors((prev) => ({
        ...prev,
        [id]: '',
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    const { confirmPassword, ...dataToSend } = formData;
    await onSubmit(dataToSend);
  };

  return (
    <>
      <SocialSignIn />

      <FormDivider />

      <form className="space-y-md" onSubmit={handleSubmit}>
        <div>
          <label className="block font-label-md text-label-md text-on-surface-variant mb-base" htmlFor="fullName">
            Full Name
          </label>
          <div className="relative group">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors">
              person
            </span>
            <input
              className={`w-full pl-12 pr-4 py-3 bg-surface border rounded-xl font-body-md text-body-md text-on-surface placeholder:text-outline-variant input-focus-ring focus:border-primary transition-all duration-200 ${
                errors.fullName ? 'border-error' : 'border-outline-variant'
              }`}
              id="fullName"
              placeholder="Alex Johnson"
              required
              type="text"
              value={formData.fullName}
              onChange={handleChange}
            />
          </div>
          {errors.fullName && <p className="text-error text-label-sm mt-xs">{errors.fullName}</p>}
        </div>

        <div>
          <label className="block font-label-md text-label-md text-on-surface-variant mb-base" htmlFor="email">
            Email Address
          </label>
          <div className="relative group">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors">
              mail
            </span>
            <input
              className={`w-full pl-12 pr-4 py-3 bg-surface border rounded-xl font-body-md text-body-md text-on-surface placeholder:text-outline-variant input-focus-ring focus:border-primary transition-all duration-200 ${
                errors.email ? 'border-error' : 'border-outline-variant'
              }`}
              id="email"
              placeholder="alex@example.com"
              required
              type="email"
              value={formData.email}
              onChange={handleChange}
            />
          </div>
          {errors.email && <p className="text-error text-label-sm mt-xs">{errors.email}</p>}
        </div>

        <div>
          <label className="block font-label-md text-label-md text-on-surface-variant mb-base" htmlFor="password">
            Password
          </label>
          <PasswordToggle
            value={formData.password}
            show={showPassword}
            onToggle={() => setShowPassword(!showPassword)}
            onChange={handleChange}
            error={errors.password}
          />
          {errors.password && <p className="text-error text-label-sm mt-xs">{errors.password}</p>}
        </div>

        <div>
          <label className="block font-label-md text-label-md text-on-surface-variant mb-base" htmlFor="confirmPassword">
            Confirm Password
          </label>
          <PasswordToggle
            id="confirmPassword"
            value={formData.confirmPassword}
            show={showConfirmPassword}
            onToggle={() => setShowConfirmPassword(!showConfirmPassword)}
            onChange={handleChange}
            error={errors.confirmPassword}
          />
          {errors.confirmPassword && <p className="text-error text-label-sm mt-xs">{errors.confirmPassword}</p>}
        </div>

        <div className="flex items-center gap-sm">
          <input
            className="w-5 h-5 rounded border-outline-variant text-primary focus:ring-primary"
            id="terms"
            type="checkbox"
            checked={termsAccepted}
            onChange={(e) => setTermsAccepted(e.target.checked)}
          />
          <label className="font-label-sm text-label-sm text-on-surface-variant" htmlFor="terms">
            I agree to the <a className="text-primary hover:underline font-semibold" href="#">Terms of Service</a> and <a className="text-primary hover:underline font-semibold" href="#">Privacy Policy</a>.
          </label>
        </div>
        {errors.terms && <p className="text-error text-label-sm">{errors.terms}</p>}

        <button
          className={`w-full py-md rounded-xl font-label-md text-label-md flex items-center justify-center gap-sm hover:opacity-90 active:scale-[0.98] transition-all duration-150 shadow-lg shadow-primary/10 ${
            loading
              ? 'bg-outline text-on-surface-variant cursor-not-allowed'
              : 'bg-primary-container text-on-primary-container'
          }`}
          type="submit"
          disabled={loading}
        >
          {loading ? (
            <>
              <span className="material-symbols-outlined animate-spin">sync</span>
              Creating account...
            </>
          ) : (
            <>
              Get Started
              <span className="material-symbols-outlined">arrow_forward</span>
            </>
          )}
        </button>
      </form>
    </>
  );
};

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

      localStorage.setItem('token', data.token);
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
      <BrandSection />

      <section className="w-full lg:w-1/2 flex items-center justify-center p-md lg:p-xl bg-background">
        <div className="w-full max-w-md space-y-lg">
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

const SigninForm = ({ onSubmit, loading }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [rememberMe, setRememberMe] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      newErrors.email = 'Valid email is required';
    }

    if (formData.password.length < 6) {
      newErrors.password = 'Password is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));
    if (errors[id]) {
      setErrors((prev) => ({
        ...prev,
        [id]: '',
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    await onSubmit({
      ...formData,
      rememberMe,
    });
  };

  return (
    <>
      <SocialSignIn />

      <FormDivider />

      <form className="space-y-md" onSubmit={handleSubmit}>
        <div>
          <label className="block font-label-md text-label-md text-on-surface-variant mb-base" htmlFor="email">
            Email Address
          </label>
          <div className="relative group">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors">
              mail
            </span>
            <input
              className={`w-full pl-12 pr-4 py-3 bg-surface border rounded-xl font-body-md text-body-md text-on-surface placeholder:text-outline-variant input-focus-ring focus:border-primary transition-all duration-200 ${
                errors.email ? 'border-error' : 'border-outline-variant'
              }`}
              id="email"
              placeholder="alex@example.com"
              required
              type="email"
              value={formData.email}
              onChange={handleChange}
            />
          </div>
          {errors.email && <p className="text-error text-label-sm mt-xs">{errors.email}</p>}
        </div>

        <div>
          <div className="flex items-center justify-between mb-base">
            <label className="font-label-md text-label-md text-on-surface-variant" htmlFor="password">
              Password
            </label>
            <a className="font-label-sm text-primary hover:underline" href="#">
              Forgot password?
            </a>
          </div>
          <PasswordToggle
            value={formData.password}
            show={showPassword}
            onToggle={() => setShowPassword(!showPassword)}
            onChange={handleChange}
            error={errors.password}
            placeholder="••••••••"
          />
          {errors.password && <p className="text-error text-label-sm mt-xs">{errors.password}</p>}
        </div>

        <div className="flex items-center gap-sm">
          <input
            className="w-5 h-5 rounded border-outline-variant text-primary focus:ring-primary"
            id="rememberMe"
            type="checkbox"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
          />
          <label className="font-label-sm text-label-sm text-on-surface-variant" htmlFor="rememberMe">
            Remember me
          </label>
        </div>

        <button
          className={`w-full py-md rounded-xl font-label-md text-label-md flex items-center justify-center gap-sm hover:opacity-90 active:scale-[0.98] transition-all duration-150 shadow-lg shadow-primary/10 ${
            loading
              ? 'bg-outline text-on-surface-variant cursor-not-allowed'
              : 'bg-primary-container text-on-primary-container'
          }`}
          type="submit"
          disabled={loading}
        >
          {loading ? (
            <>
              <span className="material-symbols-outlined animate-spin">sync</span>
              Signing in...
            </>
          ) : (
            <>
              Sign In
              <span className="material-symbols-outlined">arrow_forward</span>
            </>
          )}
        </button>
      </form>
    </>
  );
};

const SigninPage = ({ onSwitchPage }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSignin = async (formData) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('http://localhost:5000/api/auth/signin', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Signin failed');
      }

      localStorage.setItem('token', data.token);
      window.location.href = '/dashboard';
    } catch (err) {
      setError(err.message);
      console.error('Signin error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <BrandSection />

      <section className="w-full lg:w-1/2 flex items-center justify-center p-md lg:p-xl bg-background">
        <div className="w-full max-w-md space-y-lg">
          <div className="lg:hidden flex items-center gap-sm justify-center mb-md">
            <span className="material-symbols-outlined text-primary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>
              restaurant_menu
            </span>
            <span className="font-headline-md text-headline-md font-bold text-primary">VitalityDiet</span>
          </div>

          <div className="text-center lg:text-left">
            <h2 className="font-headline-lg text-headline-lg text-on-surface mb-xs">Welcome back</h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Sign in to continue your wellness journey.
            </p>
          </div>

          {error && (
            <div className="bg-error-container border border-error rounded-xl p-md">
              <p className="font-body-md text-on-error">{error}</p>
            </div>
          )}

          <SigninForm onSubmit={handleSignin} loading={loading} />

          <p className="text-center font-body-md text-body-md text-on-surface-variant mt-lg">
            Don't have an account?{' '}
            <button
              onClick={() => onSwitchPage('signup')}
              className="text-primary font-bold hover:underline"
            >
              Sign Up
            </button>
          </p>
        </div>
      </section>
    </>
  );
};

// ============================================================================
// DASHBOARD LAYOUT COMPONENTS
// ============================================================================

const Sidebar = ({ onNavigate, currentPage = 'dashboard' }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
    { id: 'meals', label: 'Meal Planner', icon: 'restaurant_menu' },
    { id: 'progress', label: 'Progress', icon: 'insights' },
    { id: 'recommendations', label: 'AI Recommendations', icon: 'psychology' },
    { id: 'profile', label: 'Profile', icon: 'person' },
  ];

  const bottomItems = [
    { id: 'settings', label: 'Settings', icon: 'settings' },
    { id: 'logout', label: 'Logout', icon: 'logout' },
  ];

  const handleNavClick = (id) => {
    if (id === 'logout') {
      localStorage.removeItem('token');
      onNavigate && onNavigate('landing');
    } else if (onNavigate) {
      onNavigate(id);
    }
  };

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 flex flex-col p-md border-r border-outline-variant bg-surface-container-low dark:bg-surface-container-highest z-40">
      <div className="mb-lg px-sm">
        <h1 className="font-headline-md text-headline-md text-primary font-bold">VitalityDiet</h1>
      </div>

      <div className="flex items-center gap-sm p-sm mb-lg bg-surface-container rounded-xl">
        <div className="w-10 h-10 rounded-full overflow-hidden bg-primary-container flex items-center justify-center">
          <img
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCcFtbLYwoVc1QjtnuSW86WH8VxHFqsCYNgRwRipyfWv8Brl2ziSiWretpjD3X2Qza7xsFLmrbgWq8NumZEo36vUHIjQVialw2KEPHeVuQ72Px9ehmDeCJsSIj6nF7dxRwJW2WiZPcCb77KalQIIuK2kI1gjXyzcAdQXt4s2UK3-a2Oy6LKwYzQoDG-C5ApbjdcvGMyHxT1urBI6Q64SAKpxbSRnUrvFIJYHf2Iqi0e_ofi5nZijqjxI6WvH6KVP75XKdruwcBylkNZ"
            alt="User profile"
          />
        </div>
        <div>
          <p className="font-label-sm text-on-surface-variant">Welcome back</p>
          <p className="font-label-md text-on-surface font-bold">Alex Johnson</p>
        </div>
      </div>

      <nav className="flex-1 space-y-xs">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => handleNavClick(item.id)}
            className={`w-full flex items-center gap-sm rounded-lg p-sm transition-all ${
              currentPage === item.id
                ? 'bg-primary-container text-on-primary-container'
                : 'text-on-surface-variant hover:bg-secondary-container/50'
            }`}
          >
            <span className="material-symbols-outlined">{item.icon}</span>
            <span className="font-label-md">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="pt-md border-t border-outline-variant space-y-xs">
        {bottomItems.map((item) => (
          <button
            key={item.id}
            onClick={() => handleNavClick(item.id)}
            className="w-full flex items-center gap-sm text-on-surface-variant hover:bg-secondary-container/50 rounded-lg p-sm transition-all"
          >
            <span className="material-symbols-outlined">{item.icon}</span>
            <span className="font-label-md">{item.label}</span>
          </button>
        ))}
      </div>
    </aside>
  );
};

const TopAppBar = ({ title = 'Progress Tracking', showDownload = true }) => {
  const [hasNewNotifications, setHasNewNotifications] = useState(true);

  const handleNotifications = () => {
    setHasNewNotifications(false);
  };

  const handleDownload = () => {
    console.log('Downloading health report...');
  };

  return (
    <header className="flex justify-between items-center w-full px-md py-sm border-b border-outline-variant bg-surface sticky top-0 z-30">
      <h2 className="font-headline-md text-headline-md text-primary font-bold">{title}</h2>

      <div className="flex items-center gap-sm">
        <button className="hover:bg-surface-variant rounded-full p-2 transition-all">
          <span className="material-symbols-outlined">search</span>
        </button>

        <button
          onClick={handleNotifications}
          className="hover:bg-surface-variant rounded-full p-2 transition-all relative"
        >
          <span className="material-symbols-outlined">notifications</span>
          {hasNewNotifications && (
            <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full border-2 border-surface"></span>
          )}
        </button>

        {showDownload && (
          <button
            onClick={handleDownload}
            className="flex items-center gap-sm bg-primary text-on-primary px-md py-2 rounded-full font-label-md hover:opacity-90 transition-all active:scale-95"
            style={{ boxShadow: '0px 15px 40px rgba(46, 204, 113, 0.15)' }}
          >
            <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>
              file_download
            </span>
            Download Monthly Health Report
          </button>
        )}
      </div>
    </header>
  );
};

const DashboardFooter = () => {
  const footerLinks = {
    quick: [
      { label: 'Sitemap', href: '#' },
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms of Service', href: '#' },
    ],
    support: [
      { label: 'Contact', href: '#' },
      { label: 'Help Center', href: '#' },
      { label: 'Community', href: '#' },
    ],
  };

  return (
    <footer className="w-full py-lg px-lg mt-xl grid grid-cols-1 md:grid-cols-3 gap-lg max-w-container-max mx-auto bg-surface-container-highest dark:bg-inverse-surface ml-64">
      <div>
        <h2 className="font-headline-md text-headline-md text-primary font-bold mb-sm">
          VitalityDiet
        </h2>
        <p className="font-label-sm text-on-surface-variant">
          © 2024 VitalityDiet. Premium Health Solutions. Built for winners.
        </p>
      </div>

      <div className="flex flex-col gap-xs">
        <h5 className="font-label-md text-on-surface font-bold">Quick Links</h5>
        {footerLinks.quick.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="font-label-sm text-on-surface-variant hover:text-on-surface hover:underline transition-colors"
          >
            {link.label}
          </a>
        ))}
      </div>

      <div className="flex flex-col gap-xs">
        <h5 className="font-label-md text-on-surface font-bold">Support</h5>
        {footerLinks.support.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="font-label-sm text-on-surface-variant hover:text-on-surface hover:underline transition-colors"
          >
            {link.label}
          </a>
        ))}
      </div>
    </footer>
  );
};

// ============================================================================
// SUMMARY & METRICS COMPONENTS
// ============================================================================

const MetricCard = ({ label, value, unit, subtitle, icon, color, progress }) => {
  return (
    <div
      className="bg-white rounded-[24px] p-md flex flex-col justify-between transition-transform hover:translate-y-[-4px]"
      style={{ boxShadow: '0px 10px 30px rgba(0, 0, 0, 0.04)' }}
    >
      <div>
        <p className="font-label-sm text-on-surface-variant mb-xs">{label}</p>
        <h3 className={`font-headline-lg text-headline-lg ${color}`}>
          {value} <span className="text-label-md font-normal text-on-surface-variant">{unit}</span>
        </h3>
      </div>

      {progress !== undefined && (
        <div className="w-full bg-secondary-container h-2 rounded-full mt-md overflow-hidden">
          <div
            className="bg-primary h-full rounded-full transition-all duration-500"
            style={{
              width: `${progress}%`,
              boxShadow: '0 0 8px rgba(46, 204, 113, 0.5)',
            }}
          />
        </div>
      )}

      {!progress && (
        <div className={`flex items-center gap-xs ${color} font-label-sm mt-md`}>
          <span className="material-symbols-outlined text-base">{icon}</span>
          <span>{subtitle}</span>
        </div>
      )}
    </div>
  );
};

const SummaryGrid = () => {
  const metrics = [
    {
      label: 'Total Weight Lost',
      value: '12.4',
      unit: 'kg',
      subtitle: '1.2kg since last month',
      icon: 'trending_down',
      color: 'text-primary',
    },
    {
      label: 'Avg Daily Calories',
      value: '1,840',
      unit: 'kcal',
      subtitle: 'Within target range',
      icon: 'check_circle',
      color: 'text-secondary',
    },
    {
      label: 'Consistency Score',
      value: '94',
      unit: '%',
      subtitle: 'Great progress!',
      progress: 94,
      color: 'text-primary',
    },
  ];

  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-md">
      {metrics.map((metric, index) => (
        <MetricCard key={index} {...metric} />
      ))}
    </section>
  );
};

// ============================================================================
// CHART COMPONENTS
// ============================================================================

const WeightChart = ({ timeRange = 'month' }) => {
  return (
    <div className="relative h-64 w-full">
      <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 1000 250">
        <defs>
          <linearGradient id="chartGradient" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#2ecc71" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#2ecc71" stopOpacity="0" />
          </linearGradient>
        </defs>

        <path
          d="M0,200 Q150,180 250,150 T500,120 T750,80 T1000,50 L1000,250 L0,250 Z"
          fill="url(#chartGradient)"
        />

        <path
          d="M0,200 Q150,180 250,150 T500,120 T750,80 T1000,50"
          fill="none"
          stroke="#006d37"
          strokeLinecap="round"
          strokeWidth="4"
        />

        <circle cx="250" cy="150" fill="#006d37" r="6" />
        <circle cx="500" cy="120" fill="#006d37" r="6" />
        <circle cx="750" cy="80" fill="#006d37" r="6" />
      </svg>

      <div
        className="absolute top-10 left-1/2 transform -translate-x-1/2 bg-white rounded-lg text-label-sm flex flex-col items-center"
        style={{
          background: 'rgba(255, 255, 255, 0.8)',
          backdropFilter: 'blur(12px)',
          border: '1px solid rgba(255, 255, 255, 0.3)',
          boxShadow: '0px 10px 30px rgba(0, 0, 0, 0.04)',
          padding: '8px 12px',
        }}
      >
        <span className="font-bold text-primary">76.5 kg</span>
        <span className="text-on-surface-variant text-[10px]">Oct 15</span>
      </div>
    </div>
  );
};

const CalorieChart = () => {
  const calorieData = [
    { day: 'Mon', actual: 1920, target: 2000, percentage: 96 },
    { day: 'Tue', actual: 2150, target: 2000, percentage: 107, exceeded: true },
    { day: 'Wed', actual: 1850, target: 2000, percentage: 92 },
    { day: 'Thu', actual: 2000, target: 2000, percentage: 100 },
    { day: 'Fri', actual: 1980, target: 2000, percentage: 99 },
    { day: 'Sat', actual: 2100, target: 2000, percentage: 105 },
    { day: 'Sun', actual: 1900, target: 2000, percentage: 95 },
  ];

  return (
    <div className="space-y-md">
      {calorieData.map((item, index) => (
        <div key={index}>
          <div className="flex justify-between text-label-sm mb-xs">
            <span>{item.day}</span>
            <span className="text-on-surface-variant">
              {item.actual} / {item.target}
            </span>
          </div>

          <div className="flex h-3 gap-1">
            {item.exceeded ? (
              <div
                className="bg-error/40 rounded-full"
                style={{ width: '100%' }}
              />
            ) : (
              <>
                <div
                  className="bg-primary-container rounded-l-full"
                  style={{ width: `${item.percentage}%` }}
                />
                <div className="flex-1 bg-secondary-container rounded-r-full" />
              </>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

const ChartsSection = () => {
  const [timeRange, setTimeRange] = useState('month');

  return (
    <section className="grid grid-cols-1 xl:grid-cols-3 gap-lg">
      <div
        className="xl:col-span-2 bg-white rounded-[24px] p-md relative overflow-hidden"
        style={{ boxShadow: '0px 10px 30px rgba(0, 0, 0, 0.04)' }}
      >
        <div className="flex justify-between items-center mb-lg">
          <div>
            <h4 className="font-headline-md text-headline-md text-on-surface">Weight Progress</h4>
            <p className="font-body-md text-on-surface-variant">Your journey over the last quarter</p>
          </div>

          <div className="flex bg-surface-container p-1 rounded-full">
            {['Week', 'Month', 'Year'].map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range.toLowerCase())}
                className={`px-md py-1 rounded-full text-label-sm transition-all ${
                  timeRange === range.toLowerCase()
                    ? 'bg-white text-primary shadow-sm font-bold'
                    : 'hover:text-primary'
                }`}
              >
                {range}
              </button>
            ))}
          </div>
        </div>

        <WeightChart timeRange={timeRange} />
      </div>

      <div
        className="bg-white rounded-[24px] p-md"
        style={{ boxShadow: '0px 10px 30px rgba(0, 0, 0, 0.04)' }}
      >
        <div className="mb-lg">
          <h4 className="font-headline-md text-headline-md text-on-surface">Calorie Intake</h4>
          <p className="font-body-md text-on-surface-variant">Actual vs Target (Last 7 Days)</p>
        </div>

        <CalorieChart />

        <div className="mt-lg p-sm bg-surface-container-low rounded-xl flex items-start gap-sm">
          <span className="material-symbols-outlined text-primary">lightbulb</span>
          <p className="font-label-sm text-on-surface-variant">
            You're averaging 5% below target on weekdays. Great job!
          </p>
        </div>
      </div>
    </section>
  );
};

const NutritionBreakdown = () => {
  const nutrients = [
    { label: 'Protein', percentage: 45, color: '#006d37' },
    { label: 'Carbs', percentage: 30, color: '#2ecc71' },
    { label: 'Fats', percentage: 25, color: '#cbdbf5' },
  ];

  return (
    <div
      className="bg-white rounded-[24px] p-md"
      style={{ boxShadow: '0px 10px 30px rgba(0, 0, 0, 0.04)' }}
    >
      <h4 className="font-headline-md text-headline-md text-on-surface mb-md">
        Nutrition Breakdown
      </h4>

      <div className="flex items-center gap-lg">
        <div className="relative w-32 h-32">
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="64"
              cy="64"
              fill="none"
              r="58"
              stroke="#f1f5f9"
              strokeWidth="12"
            />
            <circle
              cx="64"
              cy="64"
              fill="none"
              r="58"
              stroke="#006d37"
              strokeDasharray="364"
              strokeDashoffset="100"
              strokeLinecap="round"
              strokeWidth="12"
            />
            <circle
              cx="64"
              cy="64"
              fill="none"
              r="58"
              stroke="#2ecc71"
              strokeDasharray="364"
              strokeDashoffset="250"
              strokeLinecap="round"
              strokeWidth="12"
            />
          </svg>

          <div className="absolute inset-0 flex items-center justify-center flex-col">
            <span className="font-bold text-on-surface">Daily</span>
            <span className="text-[10px] text-on-surface-variant uppercase">Goal</span>
          </div>
        </div>

        <div className="space-y-sm flex-1">
          {nutrients.map((nutrient, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center gap-xs">
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: nutrient.color }}
                />
                <span className="font-label-md">{nutrient.label}</span>
              </div>
              <span className="font-label-md">{nutrient.percentage}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const Milestones = () => {
  const milestones = [
    {
      icon: 'emoji_events',
      title: '10kg Club Reached!',
      description: 'Achievement unlocked on Oct 24',
      unlocked: true,
    },
    {
      icon: 'fitness_center',
      title: 'Strength Legend',
      description: '3 workouts left to unlock',
      unlocked: false,
    },
  ];

  return (
    <div
      className="bg-white rounded-[24px] p-md"
      style={{ boxShadow: '0px 10px 30px rgba(0, 0, 0, 0.04)' }}
    >
      <h4 className="font-headline-md text-headline-md text-on-surface mb-md">Milestones</h4>

      <div className="space-y-md">
        {milestones.map((milestone, index) => (
          <div
            key={index}
            className={`flex items-center gap-md ${!milestone.unlocked ? 'opacity-50' : ''}`}
          >
            <div
              className={`w-12 h-12 rounded-full flex items-center justify-center ${
                milestone.unlocked
                  ? 'bg-secondary-fixed'
                  : 'bg-surface-container'
              }`}
            >
              <span
                className={`material-symbols-outlined ${
                  milestone.unlocked ? 'text-primary' : 'text-on-surface-variant'
                }`}
                style={milestone.unlocked ? { fontVariationSettings: "'FILL' 1" } : {}}
              >
                {milestone.icon}
              </span>
            </div>

            <div>
              <p className="font-label-md text-on-surface">{milestone.title}</p>
              <p className="font-label-sm text-on-surface-variant">{milestone.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const DetailedMetrics = () => {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 gap-lg">
      <NutritionBreakdown />
      <Milestones />
    </section>
  );
};

const DashboardPage = ({ onNavigate }) => {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar onNavigate={onNavigate} />

      <main className="ml-64 min-h-screen w-full">
        <TopAppBar />
        
        <div className="p-md lg:p-lg space-y-lg max-w-7xl mx-auto">
          <SummaryGrid />
          <ChartsSection />
          <DetailedMetrics />
        </div>

        <DashboardFooter />
      </main>
    </div>
  );
};

// ============================================================================
// MEAL PLANNER COMPONENTS
// ============================================================================

const WeeklyCalendar = ({ selectedDay, onSelectDay }) => {
  const days = [
    { day: 'MON', date: '16' },
    { day: 'TUE', date: '17', active: true },
    { day: 'WED', date: '18' },
    { day: 'THU', date: '19' },
    { day: 'FRI', date: '20' },
    { day: 'SAT', date: '21' },
    { day: 'SUN', date: '22' },
  ];

  const [viewMode, setViewMode] = useState('week');

  return (
    <section className="mt-md mb-lg">
      <div className="flex items-center justify-between mb-md">
        <div className="flex items-center gap-sm">
          <button className="p-base hover:bg-surface-container rounded-lg transition-colors">
            <span className="material-symbols-outlined">chevron_left</span>
          </button>
          <h3 className="font-headline-md text-on-surface">September 16 - 22, 2024</h3>
          <button className="p-base hover:bg-surface-container rounded-lg transition-colors">
            <span className="material-symbols-outlined">chevron_right</span>
          </button>
        </div>

        <div className="flex gap-xs bg-surface-container-low p-xs rounded-xl">
          {['Week', 'Day'].map((mode) => (
            <button
              key={mode}
              onClick={() => setViewMode(mode.toLowerCase())}
              className={`px-md py-base rounded-lg font-label-md transition-all ${
                viewMode === mode.toLowerCase()
                  ? 'bg-white shadow-sm text-primary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-7 gap-sm">
        {days.map((item, index) => (
          <button
            key={index}
            onClick={() => onSelectDay(item.date)}
            className={`flex flex-col items-center p-sm rounded-2xl transition-all transform hover:scale-[1.02] ${
              selectedDay === item.date || item.active
                ? 'bg-primary-container text-on-primary-container shadow-md'
                : 'bg-white border border-outline-variant/30 text-on-surface'
            }`}
            style={{ boxShadow: selectedDay === item.date ? '0px 10px 30px rgba(0, 0, 0, 0.04)' : 'none' }}
          >
            <span className={`font-label-sm ${selectedDay === item.date ? 'opacity-80' : 'text-on-surface-variant'}`}>
              {item.day}
            </span>
            <span className="font-headline-md mt-base">{item.date}</span>
            {(selectedDay === item.date || item.active) && (
              <div className="w-1.5 h-1.5 bg-white rounded-full mt-xs" />
            )}
          </button>
        ))}
      </div>
    </section>
  );
};

const MealCard = ({ meal, onLogMeal, onSwapMeal }) => {
  const [isLogging, setIsLogging] = useState(false);

  const handleLogClick = () => {
    setIsLogging(true);
    onLogMeal(meal.id);
    setTimeout(() => setIsLogging(false), 500);
  };

  const handleSwapClick = () => {
    onSwapMeal(meal.id);
  };

  return (
    <div
      className="bg-white rounded-[24px] overflow-hidden transition-all transform"
      style={{
        boxShadow: '0px 10px 30px rgba(0, 0, 0, 0.04)',
        border: '1px solid rgba(0, 0, 0, 0.05)',
        opacity: isLogging ? 0.5 : 1,
        transform: isLogging ? 'scale(0.98)' : 'scale(1)',
      }}
    >
      <div className="h-48 relative overflow-hidden group">
        <img
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          src={meal.image}
          alt={meal.name}
        />
        <div className="absolute top-4 left-4">
          <span className="bg-secondary-container/90 text-on-secondary-container px-sm py-xs rounded-full font-label-sm backdrop-blur-sm">
            {meal.calories} kcal
          </span>
        </div>
      </div>

      <div className="p-md">
        <h5 className="font-headline-md text-on-surface mb-xs">{meal.name}</h5>

        <div className="flex items-center gap-md mb-md">
          <div className="text-center">
            <p className="font-label-sm text-on-surface-variant">P</p>
            <p className="font-label-md font-bold">{meal.protein}g</p>
          </div>
          <div className="text-center">
            <p className="font-label-sm text-on-surface-variant">C</p>
            <p className="font-label-md font-bold">{meal.carbs}g</p>
          </div>
          <div className="text-center">
            <p className="font-label-sm text-on-surface-variant">F</p>
            <p className="font-label-md font-bold">{meal.fat}g</p>
          </div>
        </div>

        <div className="flex flex-col gap-base">
          <button
            onClick={handleLogClick}
            className="w-full py-base bg-primary text-white rounded-xl font-label-md flex items-center justify-center gap-xs transition-all hover:bg-primary/90 active:scale-95"
          >
            <span className="material-symbols-outlined text-[18px]">check_circle</span>
            Log Meal
          </button>
          <button
            onClick={handleSwapClick}
            className="w-full py-base border border-primary text-primary rounded-xl font-label-md flex items-center justify-center gap-xs transition-all hover:bg-primary-container/20 active:scale-95"
          >
            <span className="material-symbols-outlined text-[18px]">auto_fix_high</span>
            Swap Meal
          </button>
        </div>
      </div>
    </div>
  );
};

const MealGrid = ({ meals, onLogMeal, onSwapMeal }) => {
  const mealTypes = [
    { type: 'breakfast', icon: 'wb_twilight', label: 'Breakfast' },
    { type: 'lunch', icon: 'light_mode', label: 'Lunch' },
    { type: 'dinner', icon: 'bedtime', label: 'Dinner' },
    { type: 'snacks', icon: 'cookie', label: 'Snacks' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-md items-start">
      {mealTypes.map((mealType) => {
        const meal = meals.find(m => m.type === mealType.type);
        return (
          <div key={mealType.type} className="flex flex-col gap-sm">
            <div className="flex items-center justify-between px-base">
              <h4 className="font-label-md text-primary uppercase tracking-widest flex items-center gap-xs">
                <span className="material-symbols-outlined text-[20px]">{mealType.icon}</span>
                {mealType.label}
              </h4>
            </div>

            {meal && (
              <MealCard
                meal={meal}
                onLogMeal={onLogMeal}
                onSwapMeal={onSwapMeal}
              />
            )}
          </div>
        );
      })}
    </div>
  );
};

const NutritionalSummary = ({ meals }) => {
  const totals = useMemo(() => {
    return meals.reduce(
      (acc, meal) => ({
        calories: acc.calories + meal.calories,
        protein: acc.protein + meal.protein,
        carbs: acc.carbs + meal.carbs,
        fat: acc.fat + meal.fat,
      }),
      { calories: 0, protein: 0, carbs: 0, fat: 0 }
    );
  }, [meals]);

  const targets = {
    calories: 2200,
    protein: 145,
    carbs: 240,
    fat: 70,
  };

  const macros = [
    { label: 'Protein', current: totals.protein, target: targets.protein, unit: 'g' },
    { label: 'Carbs', current: totals.carbs, target: targets.carbs, unit: 'g' },
    { label: 'Fats', current: totals.fat, target: targets.fat, unit: 'g' },
    { label: 'Fiber', current: 18, target: 30, unit: 'g' },
  ];

  return (
    <div className="md:col-span-2 bg-surface-container rounded-[32px] p-lg relative overflow-hidden">
      <div className="relative z-10">
        <h4 className="font-headline-md text-on-surface mb-sm">Nutritional Summary for Today</h4>
        <p className="text-on-surface-variant mb-lg max-w-lg">
          You're currently at{' '}
          <span className="text-primary font-bold">
            {totals.calories} / {targets.calories}
          </span>{' '}
          calories. Your protein intake is optimized for muscle recovery today.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-md">
          {macros.map((macro, index) => {
            const percentage = Math.min((macro.current / macro.target) * 100, 100);
            return (
              <div
                key={index}
                className="bg-white/50 backdrop-blur-sm rounded-2xl p-md border border-white/50"
              >
                <p className="font-label-sm text-on-surface-variant uppercase">{macro.label}</p>
                <div className="w-full bg-outline-variant/30 h-1 rounded-full my-sm">
                  <div
                    className="bg-primary h-1 rounded-full transition-all duration-500"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <p className="font-label-md font-bold">
                  {macro.current}{macro.unit} / {macro.target}{macro.unit}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-primary/5 rounded-full blur-3xl"></div>
    </div>
  );
};

const GroceryList = () => {
  const groceryItems = [
    'Fresh Salmon (400g)',
    'Organic Blueberries',
    'Almond Butter',
  ];

  return (
    <div className="bg-tertiary-container rounded-[32px] p-lg flex flex-col justify-between">
      <div>
        <h4 className="font-headline-md text-on-tertiary-container mb-sm">Next Grocery Trip</h4>
        <p className="font-label-md text-on-tertiary-container/80 mb-md">
          Based on your weekly plan, you'll need 14 more items.
        </p>

        <ul className="space-y-sm">
          {groceryItems.map((item, index) => (
            <li key={index} className="flex items-center gap-sm text-on-tertiary-container">
              <span className="material-symbols-outlined text-[20px]">shopping_cart</span>
              <span className="font-label-md">{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <button className="mt-lg w-full py-md bg-white/20 backdrop-blur-md border border-white/30 text-on-tertiary-container rounded-2xl font-label-md transition-all hover:bg-white/30 active:scale-95">
        View Full List
      </button>
    </div>
  );
};

const FloatingActionButton = ({ onClick }) => {
  const handleClick = () => {
    console.log('Add custom meal clicked');
    if (onClick) onClick();
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-lg right-lg flex items-center gap-sm px-lg py-md bg-primary text-white rounded-full transition-all hover:scale-105 active:scale-95 z-50 group"
      style={{ boxShadow: '0px 15px 40px rgba(46, 204, 113, 0.15)' }}
    >
      <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
        add
      </span>
      <span className="font-label-md font-bold">Add Custom Meal</span>
    </button>
  );
};

const MealPlannerPage = ({ onNavigate }) => {
  const [selectedDay, setSelectedDay] = useState('17');
  const [meals, setMeals] = useState([
    {
      id: 1,
      name: 'Berry Bliss Acai Bowl',
      type: 'breakfast',
      calories: 420,
      protein: 12,
      carbs: 58,
      fat: 8,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBVZqxa2nOluFSIceCUgZEKc2di5zypiHMdWUK963rA-tVygQdIVHbOvzns03fIupArsugl7jRX_9seBJmmsbHtpTaRdOXy9Q6D0dfDXbNSlqNjO2nFd6d_mQ1dStYCYv_EMfrJj2Cvrn6IfB2UO47MqHziDLbj1YOJ1UdLPVVQUN7ZzlxNioC3s5XGnHhY5BH2oe-teORIm3nSG0cyLc9uYBFq7Sci3Xuc5G2DRKKtpKCwOZ-xMAxYTqU_ttKdHdgKOu2oirpnWNB_',
      logged: false,
    },
    {
      id: 2,
      name: 'Grilled Salmon Salad',
      type: 'lunch',
      calories: 580,
      protein: 34,
      carbs: 12,
      fat: 22,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuANE-HH9PhyuSjSroSWzl3J7Z7xc7_x60_dgiDGp0mj4kNJflakkqIR6fS9WvdJQwXGmkNjm8IEWLe7BEhuoQw5fayB98cqTTR5dSU5cSMhwLn5FuUI9rDK8sc_GgLURBDwACWfGPZTrkouFtR51KfonRTAkqFL9H1fgkudTFj_Ewggaq2b9orgA_hPpltXCLfBYUbU8ICpDkrdNad8OMh6ujYN5M2Hd2zuqpZK4ucKqJbqAyd-v4DiiVM3HQU9mE1oYL4vCSuh9HIU',
      logged: false,
    },
    {
      id: 3,
      name: 'Herb Beef Tenderloin',
      type: 'dinner',
      calories: 720,
      protein: 48,
      carbs: 28,
      fat: 18,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAVYp_SsxaHRkg8kv3jLkvn6gLN4526u_kIno5j2osMHtAtouOdcwKtyoH187RskC0a6nLiKWbxtMLUw3GGrC-ye5XG0gpu2CLS1COXz0bW-iD_LZHCowxPUtnmkyRGp6eFXwFiEvGr9ImtitpbbEfhx3JT0NGijlPjRdVPT1zDVrNYdL7xufNSzgAh0_TWSa8_4z7d2VF5MeC1nQ2SGChW5b6Jqo7_0N5DMFy-HmVRtMsiWOzQZKjaMBoeKlG6EPmsaa4OxPkyPbru',
      logged: false,
    },
    {
      id: 4,
      name: 'Almond Greek Yogurt',
      type: 'snacks',
      calories: 210,
      protein: 15,
      carbs: 8,
      fat: 10,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBT35l4x7Vvt5tWNiCYAetZ0H1tpceNN89Mc_Ce0xl8q0_pK7wKPgEWg1deiDrkCL6oNIQfaOynttW7roMPtbAVtENhsYeKGbD14R0YxAc9h0lMXsINizwCnlBo3Pv8BQriUTsJVLH0qMaXX7xG0eHxK-N71UKaZeIIsOsF_v_T5K5VNA8AuOdAmLq6vVQUAlQ7zjxgZIPOwFcRBu5oxw1TY_pZyHXPwdDovWNI9962umFbq_Xc4dq5BX1adhYoFfPrxcbIYBSL-xJ5',
      logged: false,
    },
  ]);

  const handleLogMeal = (mealId) => {
    setMeals(meals.map(meal => 
      meal.id === mealId ? { ...meal, logged: true } : meal
    ));
  };

  const handleSwapMeal = (mealId) => {
    console.log('Swapping meal:', mealId);
  };

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar onNavigate={onNavigate} currentPage="meals" />

      <main className="ml-64 min-h-screen w-full">
        <TopAppBar title="Meal Planner" />
        
        <div className="px-lg pb-xl max-w-container-max mx-auto">
          <WeeklyCalendar selectedDay={selectedDay} onSelectDay={setSelectedDay} />

          <MealGrid 
            meals={meals}
            onLogMeal={handleLogMeal}
            onSwapMeal={handleSwapMeal}
          />

          <section className="mt-lg grid grid-cols-1 md:grid-cols-3 gap-lg">
            <NutritionalSummary meals={meals} />
            <GroceryList />
          </section>
        </div>

        <DashboardFooter />
      </main>

      <FloatingActionButton />
    </div>
  );
};

// ============================================================================
// MAIN APP COMPONENT
// ============================================================================

const App = () => {
  const [currentPage, setCurrentPage] = useState('landing');

  const renderPage = () => {
    switch (currentPage) {
      case 'landing':
        return <LandingPage onNavigate={setCurrentPage} />;
      case 'signup':
        return <SignupPage onSwitchPage={setCurrentPage} />;
      case 'signin':
        return <SigninPage onSwitchPage={setCurrentPage} />;
      case 'dashboard':
        return <DashboardPage onNavigate={setCurrentPage} />;
      case 'meals':
        return <MealPlannerPage onNavigate={setCurrentPage} />;
      default:
        return <LandingPage onNavigate={setCurrentPage} />;
    }
  };

  return (
    <>
      {currentPage === 'landing' ? (
        renderPage()
      ) : currentPage === 'dashboard' || currentPage === 'meals' ? (
        renderPage()
      ) : (
        <main className="flex min-h-screen">
          {renderPage()}
        </main>
      )}
    </>
  );
};

export default App;
