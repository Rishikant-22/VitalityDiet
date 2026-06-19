# VitalityDiet Developer Guide

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Create environment file
cp .env.example .env.local

# 3. Start development server
npm run dev
```

Visit `http://localhost:5173` in your browser.

---

## Project Structure Deep Dive

### `src/pages/` - Page Components

These are top-level route components that manage entire pages.

**SignupPage.jsx**
- Handles user registration
- Manages form submission
- Makes API calls to `/api/auth/signup`
- Stores JWT token in localStorage
- Redirects to dashboard on success

**SigninPage.jsx**
- Handles user login
- Manages remember-me checkbox
- Makes API calls to `/api/auth/signin`
- Stores JWT token in localStorage
- Redirects to dashboard on success

### `src/components/` - Reusable Components

These are shared UI components used across pages.

**BrandSection.jsx**
- Desktop-only brand showcase
- Displays hero image, brand info, testimonials
- Uses responsive Tailwind classes
- Hidden on mobile (`hidden lg:flex`)

**SignupForm.jsx**
- Registration form component
- Includes: Full Name, Email, Password, Confirm Password, Terms checkbox
- Client-side validation
- Error display for each field
- Loading state during submission

**SigninForm.jsx**
- Login form component
- Includes: Email, Password, Remember Me, Forgot Password link
- Email and password validation
- Loading state during submission
- Error handling

**SocialSignIn.jsx**
- OAuth buttons (Google, Apple)
- Reusable across signup and signin
- Click handlers for auth flows
- Responsive grid layout

**PasswordToggle.jsx**
- Reusable password input component
- Show/hide password toggle
- Error state handling
- Icon for visibility toggle

**FormDivider.jsx**
- Visual separator between sections
- Uses horizontal line with centered text
- Reusable across forms

### `src/utils/` - Utility Functions

**api.js**
```javascript
// Features:
- Axios instance with base configuration
- Request interceptor: adds JWT token to headers
- Response interceptor: handles 401 errors
- Export: authAPI object with signup/signin/logout methods
```

**validators.js**
```javascript
// Exports validation functions:
- validateEmail()
- validatePassword()
- validateFullName()
- passwordsMatch()
- isStrongPassword()
- sanitizeInput()
- validateSignupForm()
- validateSigninForm()
```

### `src/constants/` - Configuration

**config.js**
```javascript
// Contains:
- API_BASE_URL
- AUTH_ENDPOINTS
- VALIDATION_RULES
- ERROR_MESSAGES
- SUCCESS_MESSAGES
- STORAGE_KEYS
- BRAND information
- THEME colors
```

---

## Component Communication

### Parent → Child (Props)
```jsx
<SignupForm 
  onSubmit={handleSignup}    // callback function
  loading={loading}          // boolean state
/>
```

### Child → Parent (Callbacks)
```jsx
const handleSignup = async (formData) => {
  // Parent receives form data from child
  const response = await api.signup(formData);
  // Parent manages state updates
};
```

### Global State (Needed in Future)
For storing user info, auth state, etc.:
- Consider: Redux Toolkit, Zustand, or Context API
- Currently using: React hooks (sufficient for auth flows)

---

## State Management

### Current Implementation
Using React hooks:
```jsx
const [formData, setFormData] = useState({...});
const [loading, setLoading] = useState(false);
const [errors, setErrors] = useState({});
```

### Future Enhancement
For larger app, implement Redux:
```javascript
// Store auth state globally
// Persist user data
// Manage token refresh lifecycle
```

---

## Form Validation Strategy

### Two-Layer Validation

**Client-Side (Immediate Feedback)**
```jsx
// In component state handlers
const validateForm = () => {
  const newErrors = {};
  if (!email.match(pattern)) {
    newErrors.email = 'Invalid email';
  }
  return newErrors;
};
```

**Server-Side (Security)**
```javascript
// In backend API
app.post('/auth/signup', (req, res) => {
  // Validate again on server
  // Never trust client validation
});
```

### Validation Rules (in config.js)
```javascript
PASSWORD_MIN_LENGTH: 8
NAME_MIN_LENGTH: 2
```

### Error Display
- Show error under each field
- Use red color (#ba1a1a)
- Clear on field change
- Submit button disabled until valid

---

## API Integration

### Making API Calls

```jsx
// In SignupPage.jsx
const handleSignup = async (formData) => {
  try {
    const response = await authAPI.signup(formData);
    localStorage.setItem('token', response.data.token);
    window.location.href = '/dashboard';
  } catch (err) {
    setError(err.message);
  }
};
```

### API Interceptors

**Request Interceptor**
```javascript
// Automatically adds token to headers
Authorization: Bearer {token}
```

**Response Interceptor**
```javascript
// On 401 error:
// 1. Clear token from localStorage
// 2. Redirect to signin page
// 3. Show error message
```

### Backend Requirements

```
POST /api/auth/signup
├── Request: { fullName, email, password }
├── Response: { token, user: { id, email, fullName } }
└── Errors: { message, code }

POST /api/auth/signin
├── Request: { email, password }
├── Response: { token, user: { id, email, fullName } }
└── Errors: { message, code }
```

---

## Styling with Tailwind

### Color System (from tailwind.config)
```javascript
primary: '#006d37'              // Main brand color
'primary-container': '#2ecc71'  // Button background
'on-surface': '#0b1c30'         // Text color
'surface': '#f8f9ff'            // Background
'error': '#ba1a1a'              // Error color
```

### Responsive Classes
```jsx
// Desktop only
<div className="hidden lg:flex">...</div>

// Mobile first
<div className="w-full lg:w-1/2">...</div>

// Spacing
<div className="p-md">...</div> // 24px padding
<div className="gap-sm">...</div> // 12px gap
```

### Common Patterns
```jsx
// Input with icon
<div className="relative group">
  <span className="material-symbols-outlined absolute left-4">icon</span>
  <input className="pl-12" />
</div>

// Button states
className={loading ? 'opacity-50 cursor-not-allowed' : 'hover:opacity-90'}

// Error styling
className={errors.email ? 'border-error' : 'border-outline-variant'}
```

---

## Icon System

Using Material Design Symbols:
```jsx
<span className="material-symbols-outlined">person</span>
<span className="material-symbols-outlined">mail</span>
<span className="material-symbols-outlined">lock</span>
<span className="material-symbols-outlined">visibility</span>
<span className="material-symbols-outlined">arrow_forward</span>
```

Available icons: https://fonts.google.com/icons

---

## Environment Configuration

### Development (.env.local)
```
VITE_API_URL=http://localhost:5000/api
```

### Production (.env.production)
```
VITE_API_URL=https://api.vitality.com
```

### Accessing in Code
```javascript
import.meta.env.VITE_API_URL
```

---

## Development Workflow

### 1. Create New Component
```bash
# src/components/MyComponent.jsx
import React from 'react';

const MyComponent = () => {
  return (
    <div>
      {/* content */}
    </div>
  );
};

export default MyComponent;
```

### 2. Import in Parent
```jsx
import MyComponent from '../components/MyComponent';
```

### 3. Test Locally
```bash
npm run dev
# Check browser at localhost:5173
```

### 4. Lint Before Commit
```bash
npm run lint
npm run format
```

---

## Performance Tips

### 1. Lazy Load Components
```jsx
import { lazy, Suspense } from 'react';

const SignupPage = lazy(() => import('./pages/SignupPage'));

<Suspense fallback={<div>Loading...</div>}>
  <SignupPage />
</Suspense>
```

### 2. Memoize Components
```jsx
import { memo } from 'react';

const BrandSection = memo(() => {...});
```

### 3. Optimize Images
- Use CDN for images
- Implement lazy loading
- Serve responsive sizes

### 4. Code Splitting
- Separate routes into different bundles
- Load on demand

---

## Debugging

### Browser DevTools
```javascript
// Log state changes
console.log('State:', formData);

// Check API responses
fetch(url).then(r => r.json()).then(d => console.log(d));

// Debug localStorage
localStorage.getItem('token')
```

### Vite DevTools
- Fast refresh on code changes
- Source maps for debugging
- Error overlay

### API Debugging
```javascript
// Log all API calls
// In api.js interceptors, add:
console.log('Request:', config);
console.log('Response:', response.data);
```

---

## Testing Strategy

### Unit Tests (Jest)
```javascript
// test/validators.test.js
describe('validateEmail', () => {
  test('should validate correct email', () => {
    expect(validateEmail('test@example.com')).toBe(true);
  });
});
```

### Integration Tests
```javascript
// test/SignupForm.test.jsx
describe('SignupForm', () => {
  test('should submit form with valid data', () => {
    // render component
    // fill form
    // submit
    // check API call
  });
});
```

### E2E Tests (Cypress)
```javascript
// cypress/e2e/signup.cy.js
describe('Signup Flow', () => {
  it('should complete signup', () => {
    cy.visit('http://localhost:5173');
    cy.get('#fullName').type('John Doe');
    cy.get('#email').type('john@example.com');
    cy.get('#password').type('Password123');
    cy.get('button[type="submit"]').click();
    cy.url().should('include', '/dashboard');
  });
});
```

---

## Security Checklist

- ✅ Input validation on client
- ✅ Input validation on server
- ✅ HTTPS in production
- ✅ JWT token in secure storage
- ✅ CORS properly configured
- ✅ Sensitive data not logged
- ✅ XSS protection (React escapes by default)
- ✅ CSRF token implementation (if needed)

---

## Deployment Checklist

Before deploying to production:

- [ ] Build succeeds: `npm run build`
- [ ] No console errors
- [ ] Environment variables set
- [ ] API URL points to production
- [ ] SSL certificate valid
- [ ] CORS headers correct
- [ ] Rate limiting enabled
- [ ] Error tracking setup (e.g., Sentry)

### Build and Deploy
```bash
# Build for production
npm run build

# Test production build
npm run preview

# Deploy dist folder to hosting service
# (Vercel, Netlify, AWS S3, etc.)
```

---

## Common Commands

```bash
# Development
npm run dev          # Start dev server
npm run lint         # Check code quality
npm run format       # Format code

# Production
npm run build        # Create optimized bundle
npm run preview      # Preview production build

# Maintenance
npm install          # Install dependencies
npm update          # Update dependencies
npm audit           # Check security vulnerabilities
```

---

## Resources & References

- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Axios](https://axios-http.com/)
- [Material Symbols](https://fonts.google.com/icons)
- [MDN Web Docs](https://developer.mozilla.org/)

---

## Support & Troubleshooting

### Common Issues

**Port 5173 already in use**
```bash
# Kill process on port 5173
# Or use different port:
npm run dev -- --port 3000
```

**Module not found**
```bash
# Clear node_modules and reinstall
rm -rf node_modules
npm install
```

**Tailwind styles not applying**
```bash
# Restart dev server
npm run dev
# Or rebuild CSS:
npm run build
```

---

**Last Updated**: 2024
**Version**: 1.0.0
**Status**: Production Ready
