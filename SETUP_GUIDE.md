# VitalityDiet MERN Stack - Setup Guide

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Git

## Installation

### 1. Clone the Repository

```bash
cd frontend
npm install
```

### 2. Environment Configuration

Create a `.env.local` file in the root directory:

```bash
cp .env.example .env.local
```

Update the environment variables as needed:

```
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME=VitalityDiet
VITE_APP_VERSION=1.0.0
```

### 3. Start Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173` (default Vite port).

## Project Structure Overview

### Pages (`src/pages/`)
- **SignupPage**: User registration page with form validation
- **SigninPage**: User login page with remember-me functionality

### Components (`src/components/`)
- **BrandSection**: Left sidebar with brand showcase (desktop only)
- **SignupForm**: Registration form with validation
- **SigninForm**: Login form
- **SocialSignIn**: OAuth buttons (Google, Apple)
- **PasswordToggle**: Reusable password input component
- **FormDivider**: Visual separator component

### Utilities (`src/utils/`)
- **api.js**: Axios configuration, interceptors, and API calls

### Constants (`src/constants/`)
- **config.js**: App-wide configuration and constants

## Key Features

### ✅ Form Validation
- Client-side validation for all forms
- Real-time error display
- Password confirmation for signup
- Email format validation

### ✅ Authentication
- JWT token-based authentication
- Auto token refresh on 401 errors
- Remember-me option for signin
- Secure token storage in localStorage

### ✅ UI/UX
- Responsive design (mobile and desktop)
- Material Design Icons
- Tailwind CSS styling
- Loading states
- Error handling
- Smooth transitions

### ✅ Security
- Password toggle visibility
- Terms acceptance checkbox
- CORS-ready API client
- Request interceptors for auth

## API Integration

### Signup
```javascript
POST /api/auth/signup
Body: {
  fullName: string,
  email: string,
  password: string
}
```

### Signin
```javascript
POST /api/auth/signin
Body: {
  email: string,
  password: string,
  rememberMe: boolean
}
```

### Response Format
```json
{
  "success": true,
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "email": "user@example.com",
    "fullName": "User Name"
  }
}
```

## Building for Production

### Build
```bash
npm run build
```

### Output
- Optimized bundle in `dist/` folder
- Minified CSS and JS
- Optimized images
- Ready for deployment

### Deployment
```bash
# Build the project
npm run build

# Preview production build locally
npm run preview

# Deploy dist folder to your hosting service
```

## Common Issues & Solutions

### Issue: CORS Error
**Solution**: Ensure backend has CORS enabled for frontend URL

### Issue: Token Expiry
**Solution**: Implement refresh token logic in interceptors

### Issue: Form Validation Not Working
**Solution**: Check that all input IDs match the state object keys

### Issue: Styling Not Applied
**Solution**: Clear browser cache and rebuild the project

## Code Quality

### Linting
```bash
npm run lint
```

### Code Formatting
```bash
npm run format
```

## Development Best Practices

1. **Component Reusability**: Extract reusable components
2. **Error Handling**: Always handle API errors gracefully
3. **Loading States**: Show loading feedback to users
4. **Validation**: Validate both client and server-side
5. **Security**: Never expose sensitive data in code
6. **Performance**: Optimize images and lazy load components

## Next Steps for Full MERN Stack

1. **Backend Setup** (Node.js + Express)
   - User authentication routes
   - Database models (MongoDB)
   - JWT implementation
   - Email verification

2. **Additional Frontend Features**
   - React Router for navigation
   - Context API or Redux for state management
   - Toast notifications
   - Dashboard page
   - User profile management

3. **DevOps**
   - CI/CD pipeline (GitHub Actions)
   - Docker containerization
   - Environment-based configurations

4. **Testing**
   - Unit tests (Jest)
   - Integration tests
   - E2E tests (Cypress)

## Resources

- [Vite Documentation](https://vitejs.dev/)
- [React Documentation](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Axios Documentation](https://axios-http.com/)
- [Material Icons](https://fonts.google.com/icons)

## Support

For issues or questions, refer to the ARCHITECTURE.md file for more details about the project structure.
