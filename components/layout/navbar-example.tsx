/**
 * Navbar Component Usage Examples
 *
 * This file demonstrates how to use the Navbar component in your application.
 * You can delete this file after reviewing the examples.
 */

import Navbar from './navbar';

// Example 1: Basic Usage in Layout
export function LayoutExample() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="container py-6">
        {/* Your page content here */}
        <h1>Dashboard</h1>
      </main>
    </div>
  );
}

// Example 2: With Custom Styling
export function CustomStyledExample() {
  return (
    <div className="min-h-screen">
      <Navbar className="border-b-2 shadow-lg" />
      <main className="container py-6">
        {/* Your page content here */}
      </main>
    </div>
  );
}

// Example 3: In App Layout (Recommended)
// File: app/layout.tsx or app/(dashboard)/layout.tsx
export function AppLayoutExample({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}

// Example 4: With Sidebar Layout
export function SidebarLayoutExample({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="flex">
        {/* Sidebar would go here */}
        <aside className="w-64 border-r">
          {/* Sidebar content */}
        </aside>
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}

/**
 * Integration Notes:
 *
 * 1. ThemeProvider Setup:
 *    Wrap your app with ThemeProvider from next-themes:
 *
 *    import { ThemeProvider } from 'next-themes';
 *
 *    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
 *      <Navbar />
 *      {children}
 *    </ThemeProvider>
 *
 * 2. Authentication Integration:
 *    Replace the mock user data in UserProfileDropdown with your auth context:
 *
 *    const { user, logout } = useAuth(); // Your auth hook
 *
 * 3. Notification System:
 *    Replace the mock notifications with real data:
 *
 *    const { notifications } = useNotifications(); // Your notification hook
 *
 * 4. Search Functionality:
 *    Implement search by adding a handler:
 *
 *    const handleSearch = (query: string) => {
 *      // Implement your search logic
 *      router.push(`/search?q=${query}`);
 *    };
 *
 * 5. Navigation Links:
 *    Update the navigationLinks array to match your routes:
 *
 *    const navigationLinks = [
 *      { label: 'Dashboard', href: '/dashboard', icon: Home },
 *      // Add your custom routes here
 *    ];
 */
