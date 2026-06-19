# VitalityDiet MERN - Quick Reference

## File Structure at a Glance

```
frontend/
├── src/
│   ├── App.jsx                    ← Main app with page routing
│   ├── main.jsx                   ← Entry point
│   ├── components/                ← Reusable UI components
│   │   ├── BrandSection.jsx       ← Desktop brand showcase
│   │   ├── SignupForm.jsx         ← Registration form
│   │   ├── SigninForm.jsx         ← Login form
│   │   ├── SocialSignIn.jsx       ← OAuth buttons
│   │   ├── PasswordToggle.jsx     ← Password input
│   │   └── FormDivider.jsx        ← Visual separator
│   ├── pages/                     ← Page components
│   │   ├── SignupPage.jsx         ← Registration page
│   │   └── SigninPage.jsx         ← Login page
│   ├── utils/
│   │   ├── api.js                 ← Axios config + API calls
│   │   └── validators.js          ← Form validation functions
│   └── constants/
│       └── config.js              ← App configuration
├── index.html                     ← HTML template
├── package.json                   ← Dependencies
├── .env.local                     ← Environment variables
├── .gitignore                     ← Git ignore rules
├── ARCHITECTURE.md                ← Component architecture
├── SETUP_GUIDE.md                 ← Setup instructions
├── DEVELOPER_GUIDE.md             ← Development reference
└── REFACTORING_SUMMARY.md         ← What changed
```

---

## Key Concepts

### State Flows
```
App.jsx
  ├─> currentPage (state)
  ├─> SignupPage (component)
  │   ├─> formData (state)
  │   ├─> loading (state)
  │   └─> error (state)
  └─> SigninPage (component)
      ├─> formData (state)
      ├─> loading (state)
      └─> error (state)
```

### Data Flow
```
User Input
    ↓
Component State (formData)
    ↓
Validation (validateForm())
    ↓
API Call (authAPI.signup/signin)
    ↓
Token Storage (localStorage)
    ↓
Redirect (window.location.href)
```

---

## Common Tasks

### Add New Form Field
1. Add to initial state in component
2. Add to JSX input
3. Add validation rule in validateForm()
4. Display error message if needed

### Create New Component
1. Create file in `src/components/`
2. Use functional component with hooks
3. Export as default
4. Import in parent component

### Update API Call
1. Modify `src/utils/api.js`
2. Update endpoint and payload
3. Update error handling
4. Test with backend

### Change Styling
1. Modify Tailwind classes in JSX
2. Or update `tailwind.config` in `index.html`
3. Restart dev server if needed

### Add Form Validation
1. Add rule to `src/utils/validators.js`
2. Call in component's validateForm()
3. Display error message
4. Test edge cases

---

## Commands

```bash
npm run dev          # Development mode
npm run build        # Production build
npm run lint         # Check code quality
npm run format       # Format code automatically
npm run preview      # Preview production build
npm install          # Install dependencies
```

---

## API Integration

### Signup Request
```javascript
POST /api/auth/signup
{
  fullName: "John Doe",
  email: "john@example.com",
  password: "SecurePass123"
}
```

### Signin Request
```javascript
POST /api/auth/signin
{
  email: "john@example.com",
  password: "SecurePass123",
  rememberMe: true
}
```

### Success Response
```javascript
{
  success: true,
  token: "eyJhbGciOiJIUzI1NiIs...",
  user: {
    id: "123",
    email: "john@example.com",
    fullName: "John Doe"
  }
}
```

### Error Response
```javascript
{
  success: false,
  message: "Email already exists",
  code: "EMAIL_EXISTS"
}
```

---

## Component Props

### SignupForm
```jsx
<SignupForm 
  onSubmit={(formData) => {}}  // Callback on form submit
  loading={false}               // Show loading state
/>
```

### SigninForm
```jsx
<SigninForm 
  onSubmit={(formData) => {}}  // Callback on form submit
  loading={false}               // Show loading state
/>
```

---

## Environment Variables

```bash
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME=VitalityDiet
VITE_APP_VERSION=1.0.0
```

Access in code:
```javascript
import.meta.env.VITE_API_URL
```

---

## Validation Rules

```javascript
PASSWORD_MIN_LENGTH = 8
NAME_MIN_LENGTH = 2
NAME_MAX_LENGTH = 50
EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
```

---

## Storage Keys

```javascript
localStorage.setItem('token', jwtToken)
localStorage.setItem('refreshToken', refreshToken)
localStorage.setItem('userId', userId)
```

---

## Color Theme

| Color | Hex | Usage |
|-------|-----|-------|
| Primary | #006d37 | Links, icons |
| Primary Container | #2ecc71 | Buttons |
| Error | #ba1a1a | Error messages |
| Surface | #f8f9ff | Background |
| On Surface | #0b1c30 | Text |

---

## Material Icons Used

```
person        - User profile
mail          - Email input
lock          - Password input
visibility    - Show password
visibility_off - Hide password
arrow_forward - Submit button
restaurant_menu - Brand icon
check_circle  - Success state
sync         - Loading state
```

---

## Debugging Tips

```javascript
// Log component state
console.log('Form Data:', formData);

// Check localStorage
console.log('Token:', localStorage.getItem('token'));

// Test API call
const response = await fetch('http://localhost:5000/api/auth/signup', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ fullName, email, password })
});
console.log(response.json());

// Check Tailwind
// Press F12 → Inspect Element → Check computed styles
```

---

## Git Workflow

```bash
git add .                    # Stage all changes
git commit -m "feat: ..."    # Commit with message
git push origin main         # Push to remote

# Feature branch
git checkout -b feature/xyz  # Create feature branch
git push -u origin feature/xyz # Push new branch
```

---

## Deployment

### Build
```bash
npm run build
# Creates optimized dist/ folder
```

### Deploy to Vercel
```bash
npm install -g vercel
vercel
# Follow prompts to deploy
```

### Deploy to Netlify
```bash
npm run build
# Drag dist/ folder to Netlify drop zone
```

### Deploy to Custom Server
```bash
npm run build
# Upload dist/ contents to server
# Configure server to serve index.html for all routes
```

---

## Performance Checklist

- [ ] Lazy load components
- [ ] Memoize expensive components
- [ ] Optimize images
- [ ] Code split by routes
- [ ] Minimize bundle size
- [ ] Remove unused CSS
- [ ] Enable compression
- [ ] Cache API responses

---

## Security Checklist

- [ ] Validate all inputs
- [ ] Use HTTPS in production
- [ ] Store JWT securely
- [ ] Implement CORS properly
- [ ] Rate limit API calls
- [ ] Never log sensitive data
- [ ] Update dependencies regularly
- [ ] Use environment variables for secrets

---

## Next Steps

1. **Setup Backend**
   - Node.js + Express
   - MongoDB connection
   - JWT authentication
   - API endpoints

2. **Add Features**
   - Email verification
   - Password reset
   - Social login
   - Dashboard page

3. **Improve UX**
   - Toast notifications
   - Loading skeletons
   - Error boundaries
   - Dark mode

4. **DevOps**
   - CI/CD pipeline
   - Docker containerization
   - Environment configs
   - Logging & monitoring

---

## Quick Troubleshooting

| Issue | Solution |
|-------|----------|
| Port already in use | `npm run dev -- --port 3000` |
| Styles not showing | Restart dev server |
| Module not found | `npm install` |
| API not connecting | Check `VITE_API_URL` in `.env.local` |
| Token not working | Clear localStorage, signin again |
| Validation not working | Check field IDs match state keys |

---

**For detailed info, see:**
- SETUP_GUIDE.md - Installation & configuration
- DEVELOPER_GUIDE.md - Development & debugging
- ARCHITECTURE.md - Component structure
- REFACTORING_SUMMARY.md - What changed

---

**Status**: ✅ Ready to Use
**Last Updated**: 2024
