# Frontend Components Guide

This document provides a comprehensive overview of all the React components available in the frontend application for social media integration.

## Table of Contents

1. [Authentication Components](#authentication-components)
2. [Profile Components](#profile-components)
3. [Social Media Components](#social-media-components)
4. [Admin Components](#admin-components)
5. [Usage Examples](#usage-examples)
6. [Component Integration](#component-integration)

## Authentication Components

### FacebookLoginButton
A React component that handles Facebook OAuth login using the Facebook SDK.

**Features:**
- Initializes Facebook SDK
- Handles user login flow
- Requests necessary permissions (pages, email, profile)
- Sends access token to backend

**Props:**
```typescript
interface FacebookLoginButtonProps {
  onLogin?: (response: any) => void;
  onError?: (error: any) => void;
  className?: string;
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
}
```

**Usage:**
```tsx
import { FacebookLoginButton } from '../components';

<FacebookLoginButton 
  onLogin={(response) => console.log('Login successful:', response)}
  onError={(error) => console.error('Login failed:', error)}
  variant="primary"
  size="md"
/>
```

### InstagramLoginButton
A component that initiates Instagram OAuth flow by redirecting to Instagram's authorization page.

**Features:**
- Redirects to Instagram OAuth
- Configurable scopes and permissions
- Customizable styling

**Props:**
```typescript
interface InstagramLoginButtonProps {
  onRedirect?: () => void;
  className?: string;
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
}
```

**Usage:**
```tsx
import { InstagramLoginButton } from '../components';

<InstagramLoginButton 
  onRedirect={() => console.log('Redirecting to Instagram...')}
  variant="primary"
  size="md"
/>
```

### InstagramCallback
Handles the Instagram OAuth callback, processes the authorization code, and exchanges it for an access token.

**Features:**
- Processes OAuth callback
- Exchanges code for access token
- Provides loading and error states
- Automatic redirect after successful authentication

**Usage:**
```tsx
import { InstagramCallback } from '../components';

// This component should be used in a route that matches Instagram's redirect URI
<InstagramCallback />
```

### LogoutButton
A component that handles user logout by clearing authentication state and redirecting.

**Features:**
- Confirms logout action
- Clears local storage and cookies
- Redirects to login page
- Configurable confirmation dialog

**Props:**
```typescript
interface LogoutButtonProps {
  onLogout?: () => void;
  variant?: 'primary' | 'secondary' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  showConfirmation?: boolean;
  className?: string;
}
```

**Usage:**
```tsx
import { LogoutButton } from '../components';

<LogoutButton 
  onLogout={() => console.log('User logged out')}
  variant="danger"
  size="md"
  showConfirmation={true}
/>
```

## Profile Components

### ComprehensiveProfile
Displays comprehensive user profile information including social media connections.

**Features:**
- Shows user profile summary
- Displays social media connection status
- Allows disconnecting social accounts
- Real-time data refresh

**Props:**
```typescript
interface ComprehensiveProfileProps {
  className?: string;
}
```

**Usage:**
```tsx
import { ComprehensiveProfile } from '../components';

<ComprehensiveProfile className="my-4" />
```

## Social Media Components

### SocialMediaData
A comprehensive component for viewing Facebook and Instagram data with tabbed navigation.

**Features:**
- Tabbed interface for Facebook and Instagram
- Displays user information, pages, media, and insights
- Real-time data fetching
- Error handling and loading states

**Props:**
```typescript
interface SocialMediaDataProps {
  className?: string;
}
```

**Usage:**
```tsx
import { SocialMediaData } from '../components';

<SocialMediaData className="my-4" />
```

### CustomerInsights
Displays aggregated analytics and insights from connected social media accounts.

**Features:**
- Platform-specific filtering (Facebook, Instagram, All)
- Time range selection (7d, 30d, 90d, 1y)
- Engagement, reach, and impression metrics
- Responsive design with loading states

**Props:**
```typescript
interface CustomerInsightsProps {
  className?: string;
}
```

**Usage:**
```tsx
import { CustomerInsights } from '../components';

<CustomerInsights className="my-4" />
```

## Admin Components

### TokenManagement
An administrative component for managing social media access tokens and refresh schedules.

**Features:**
- Token statistics overview
- Bulk token refresh operations
- Automatic scheduling configuration
- Platform-specific breakdowns

**Props:**
```typescript
interface TokenManagementProps {
  className?: string;
}
```

**Usage:**
```tsx
import { TokenManagement } from '../components';

<TokenManagement className="my-4" />
```

## Usage Examples

### Basic Dashboard Layout
```tsx
import React from 'react';
import {
  ComprehensiveProfile,
  CustomerInsights,
  SocialMediaData,
  LogoutButton
} from '../components';

const Dashboard: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header with Logout */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Social Media Dashboard</h1>
        <LogoutButton variant="danger" />
      </div>

      {/* Profile Section */}
      <div className="mb-8">
        <ComprehensiveProfile />
      </div>

      {/* Insights Section */}
      <div className="mb-8">
        <CustomerInsights />
      </div>

      {/* Social Media Data */}
      <div className="mb-8">
        <SocialMediaData />
      </div>
    </div>
  );
};

export default Dashboard;
```

### Authentication Page
```tsx
import React from 'react';
import { FacebookLoginButton, InstagramLoginButton } from '../components';

const AuthPage: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Sign in to your account
          </h2>
        </div>
        
        <div className="space-y-4">
          <FacebookLoginButton 
            variant="primary"
            size="lg"
            className="w-full"
          />
          
          <InstagramLoginButton 
            variant="secondary"
            size="lg"
            className="w-full"
          />
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
```

### Admin Panel
```tsx
import React from 'react';
import { TokenManagement } from '../components';

const AdminPanel: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Admin Panel</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <h2 className="text-2xl font-semibold mb-4">Token Management</h2>
          <TokenManagement />
        </div>
        
        <div>
          <h2 className="text-2xl font-semibold mb-4">System Status</h2>
          {/* Other admin components */}
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
```

## Component Integration

### Environment Variables
Ensure these environment variables are set in your `.env` file:

```env
REACT_APP_FACEBOOK_APP_ID=your_facebook_app_id
REACT_APP_INSTAGRAM_CLIENT_ID=your_instagram_client_id
REACT_APP_REDIRECT_URI=your_redirect_uri
```

### CSS Dependencies
The components use Tailwind CSS classes. Ensure Tailwind CSS is properly configured in your project.

### Backend API
All components expect the backend API to be running and accessible at the same domain. The components use relative URLs for API calls.

### Authentication State
Components that require authentication (like `ComprehensiveProfile`, `CustomerInsights`) expect the user to be authenticated. Ensure proper authentication state management is in place.

## Styling and Customization

### Tailwind CSS Classes
All components use Tailwind CSS utility classes for styling. You can customize the appearance by:

1. Modifying the `className` prop
2. Overriding Tailwind classes in your CSS
3. Using CSS custom properties for theme colors

### Responsive Design
Components are built with responsive design in mind using Tailwind's responsive prefixes:
- `sm:` for small screens (640px+)
- `md:` for medium screens (768px+)
- `lg:` for large screens (1024px+)
- `xl:` for extra large screens (1280px+)

### Dark Mode Support
Components can be easily adapted for dark mode by adding dark mode variants to Tailwind classes.

## Error Handling

All components include comprehensive error handling:
- Network request failures
- Authentication errors
- Data validation errors
- User-friendly error messages
- Retry mechanisms where appropriate

## Performance Considerations

- Components use React hooks efficiently
- API calls are debounced where appropriate
- Loading states prevent unnecessary re-renders
- Error boundaries can be implemented for production

## Testing

Components can be tested using:
- React Testing Library
- Jest for unit tests
- Cypress for integration tests
- Storybook for component development

## Browser Support

Components support modern browsers:
- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## Accessibility

Components include:
- Proper ARIA labels
- Keyboard navigation support
- Screen reader compatibility
- Focus management
- Semantic HTML structure

