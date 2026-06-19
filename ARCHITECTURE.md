# VitalityDiet Frontend - MERN Stack Architecture

## Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── BrandSection.jsx
│   ├── FormDivider.jsx
│   ├── PasswordToggle.jsx
│   ├── SigninForm.jsx
│   ├── SignupForm.jsx
│   └── SocialSignIn.jsx
├── pages/               # Page components (routes)
│   ├── SigninPage.jsx
│   └── SignupPage.jsx
├── utils/              # Utility functions
│   └── api.js         # Axios instance and API calls
├── App.jsx            # Main app component with routing
└── main.jsx           # Entry point
```

## Component Architecture

### Pages
- **SignupPage**: Handles user registration with validation
- **SigninPage**: Handles user login with remember-me option

### Components
- **BrandSection**: Desktop-only brand showcase section
- **SignupForm**: Form with validation, password confirmation, and terms acceptance
- **SigninForm**: Login form with email and password
- **SocialSignIn**: Google and Apple OAuth buttons
- **FormDivider**: Visual separator between social and form input
- **PasswordToggle**: Reusable password input with show/hide toggle

## State Management

Currently using React hooks (useState). For larger apps, consider:
- Redux Toolkit
- Zustand
- Context API with useReducer

## API Integration

### API Client (`src/utils/api.js`)
- Axios instance with base configuration
- Request interceptor for adding JWT tokens
- Response interceptor for handling 401 errors
- Auth API methods: signup, signin, logout, refreshToken

### Environment Variables
```
VITE_API_URL=http://localhost:5000/api
```

## Authentication Flow

1. User enters credentials on signup/signin page
2. Form validates client-side
3. API call sent to backend
4. Token stored in localStorage
5. Token added to all subsequent requests via interceptor
6. On 401 error, token cleared and user redirected to signin

## Styling

- Tailwind CSS for styling
- Custom Tailwind configuration in index.html
- Material Design Icons for UI elements
- Responsive design (mobile-first approach)

## Development Setup

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Format code
npm run format
```

## Best Practices

1. **Component Naming**: Use PascalCase for components
2. **Props Drilling**: Use Context API or state management for deep nesting
3. **API Calls**: Centralize in utils/api.js
4. **Validation**: Implement both client-side and server-side validation
5. **Error Handling**: Always provide user feedback for errors
6. **Security**: 
   - Never store sensitive data in localStorage except tokens
   - Use HTTPS in production
   - Validate all user inputs
   - Implement CSRF protection

## Performance Optimization

1. **Code Splitting**: Use React.lazy() for route-based splitting
2. **Memoization**: Use React.memo() for expensive components
3. **Image Optimization**: Serve optimized images from CDN
4. **Lazy Loading**: Implement image lazy loading for hero images

## Next Steps

1. Set up backend API (Express.js + MongoDB)
2. Implement OAuth providers (Google, Apple)
3. Add routing (React Router)
4. Add form state management library (React Hook Form, Formik)
5. Add toast notifications (react-hot-toast)
6. Implement dark mode toggle
7. Add PWA capabilities
