# Layout Components

This directory contains layout components for the Estimation Costing Application.

## Navbar Component

A professional, responsive navigation bar component with the following features:

### Features

- **Logo/Branding**: Left-aligned with icon and text
- **Navigation Links**: Desktop navigation with active state highlighting
- **Global Search Bar**: Centered search input for desktop
- **Notifications**: Bell icon with unread count badge
- **Theme Toggle**: Light/Dark/System theme switcher
- **User Profile Dropdown**: Avatar with user menu (Profile, Settings, Logout)
- **Mobile Menu**: Hamburger menu with slide-out sheet for mobile devices
- **Sticky Position**: Stays at top of viewport while scrolling
- **Dark Mode Support**: Full theme support using next-themes
- **Accessibility**: ARIA labels, keyboard navigation, screen reader support

### Usage

```tsx
import Navbar from '@/components/layout/navbar';

export default function Layout({ children }) {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>{children}</main>
    </div>
  );
}
```

### Props

```tsx
interface NavbarProps {
  className?: string; // Optional additional CSS classes
}
```

### Customization

#### Update Navigation Links

Edit the `navigationLinks` array in `navbar.tsx`:

```tsx
const navigationLinks: NavigationLink[] = [
  { label: 'Dashboard', href: '/dashboard', icon: Home },
  { label: 'Estimations', href: '/estimations', icon: Calculator },
  { label: 'Quotes', href: '/quotes', icon: FileText },
  { label: 'Master Data', href: '/master-data', icon: Database },
];
```

#### Integrate Authentication

Replace the mock user data in `UserProfileDropdown`:

```tsx
// Before
const user = {
  name: 'John Doe',
  email: 'john.doe@example.com',
  avatar: '',
  initials: 'JD',
};

// After
const { user } = useAuth(); // Your auth hook
```

#### Add Real Notifications

Replace the mock notifications in `NotificationDropdown`:

```tsx
// Before
const [notifications] = React.useState([...]);

// After
const { notifications, markAsRead } = useNotifications();
```

#### Implement Search Functionality

Add a search handler in the main `Navbar` component:

```tsx
const handleSearch = (query: string) => {
  if (query.trim()) {
    router.push(`/search?q=${encodeURIComponent(query)}`);
  }
};

// Update the Input onChange
onChange={(e) => {
  setSearchQuery(e.target.value);
  if (e.target.value.trim()) {
    handleSearch(e.target.value);
  }
}}
```

### Theme Setup

Ensure your app is wrapped with `ThemeProvider` from `next-themes`:

```tsx
// app/layout.tsx
import { ThemeProvider } from 'next-themes';

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
```

### Responsive Breakpoints

- **Mobile**: < 768px - Shows hamburger menu, hides desktop nav and search
- **Tablet**: 768px - 1024px - Shows desktop nav without labels, search bar visible
- **Desktop**: > 1024px - Full navigation with labels, centered search bar
- **Large Desktop**: > 1280px - Navigation labels always visible

### Component Structure

```
Navbar (Main Component)
├── Logo/Brand
├── Desktop Navigation Links
├── Global Search Bar
└── Right Side Actions
    ├── NotificationDropdown
    ├── ThemeToggle
    ├── UserProfileDropdown
    └── Mobile Menu (Sheet)
        └── MobileMenu Component
```

### Accessibility Features

- **Semantic HTML**: Uses `<nav>` element
- **ARIA Labels**: All icon-only buttons have descriptive labels
- **Keyboard Navigation**: Full keyboard support for all interactive elements
- **Focus Management**: Clear focus indicators on all focusable elements
- **Screen Reader Support**: Proper labels and announcements
- **Skip Links**: Can be added for keyboard users
- **Color Contrast**: Meets WCAG 2.1 AA standards

### Styling

The component uses:

- **Tailwind CSS**: Utility-first styling
- **shadcn/ui components**: Button, DropdownMenu, Sheet, etc.
- **Custom Utilities**: `cn()` function for class merging
- **CSS Variables**: Theme-aware color system
- **Dark Mode**: Automatic theme switching via `next-themes`

### Dependencies

- `next` (15.5.5+)
- `react` (19.1.0+)
- `next-themes` (0.4.6+)
- `lucide-react` (0.545.0+)
- `@radix-ui/*` (via shadcn/ui)
- `tailwindcss` (4.0+)

### Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- iOS Safari (latest)
- Chrome Mobile (latest)

### Performance Considerations

- **Code Splitting**: Component is client-side only (`'use client'`)
- **Memoization**: Can add React.memo for subcomponents if needed
- **Lazy Loading**: Mobile menu only renders when opened
- **Hydration Handling**: Theme toggle prevents hydration mismatch

### Testing

```tsx
// Example test
import { render, screen } from '@testing-library/react';
import Navbar from './navbar';

test('renders navigation links', () => {
  render(<Navbar />);
  expect(screen.getByText('Dashboard')).toBeInTheDocument();
  expect(screen.getByText('Estimations')).toBeInTheDocument();
});
```

### Troubleshooting

**Issue**: Theme toggle not working
- **Solution**: Ensure `ThemeProvider` is properly configured in root layout

**Issue**: Mobile menu not opening
- **Solution**: Check that Sheet component is properly imported from shadcn/ui

**Issue**: Navigation links not highlighting
- **Solution**: Verify `usePathname()` hook is working and routes match exactly

**Issue**: Search input not visible
- **Solution**: Check responsive breakpoint classes (hidden on mobile by default)

### Future Enhancements

- [ ] Add command palette (Cmd+K) for quick navigation
- [ ] Implement real-time notification updates
- [ ] Add notification preferences
- [ ] Support for nested navigation menus
- [ ] Breadcrumb integration
- [ ] Custom logo upload support
- [ ] Multi-language support
- [ ] Analytics integration

## Sidebar Component

See `sidebar.tsx` for the application sidebar component.

---

**File**: `/components/layout/navbar.tsx`
**Created**: 2025-10-15
**Last Updated**: 2025-10-15
**Version**: 1.0.0
