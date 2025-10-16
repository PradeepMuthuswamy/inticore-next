/**
 * Sidebar navigation menu structure
 * Main application navigation routes
 */

import {
  LayoutDashboard,
  FileText,
  Calculator,
  Database,
  Settings,
  Users,
  BarChart3,
  ClipboardList,
  Package,
  Wrench,
  TestTube,
  TrendingUp,
  FolderOpen,
  type LucideIcon,
} from 'lucide-react';

export interface NavigationItem {
  title: string;
  href: string;
  icon: LucideIcon;
  description?: string;
  badge?: string;
  children?: Omit<NavigationItem, 'children'>[];
}

export const NAVIGATION: NavigationItem[] = [
  {
    title: 'Dashboard',
    href: '/',
    icon: LayoutDashboard,
    description: 'Overview and analytics',
  },
  {
    title: 'Estimations',
    href: '/estimations',
    icon: Calculator,
    description: 'Create and manage cost estimations',
    children: [
      {
        title: 'New Estimation',
        href: '/estimations/new',
        icon: FileText,
        description: 'Create a new estimation',
      },
      {
        title: 'All Estimations',
        href: '/estimations',
        icon: ClipboardList,
        description: 'View all estimations',
      },
      {
        title: 'Drafts',
        href: '/estimations/drafts',
        icon: FolderOpen,
        description: 'View draft estimations',
      },
    ],
  },
  {
    title: 'Quotations',
    href: '/quotations',
    icon: FileText,
    description: 'Manage quotes and proposals',
    children: [
      {
        title: 'All Quotations',
        href: '/quotations',
        icon: FileText,
        description: 'View all quotations',
      },
      {
        title: 'Pending Approval',
        href: '/quotations/pending',
        icon: ClipboardList,
        description: 'Quotes pending approval',
        badge: 'dynamic',
      },
      {
        title: 'Approved',
        href: '/quotations/approved',
        icon: ClipboardList,
        description: 'Approved quotations',
      },
      {
        title: 'Issued',
        href: '/quotations/issued',
        icon: ClipboardList,
        description: 'Issued quotations',
      },
    ],
  },
  {
    title: 'Parts Library',
    href: '/parts',
    icon: Package,
    description: 'Manage part specifications',
  },
  {
    title: 'Master Data',
    href: '/master-data',
    icon: Database,
    description: 'Manage rates and configurations',
    children: [
      {
        title: 'Materials',
        href: '/master-data/materials',
        icon: Package,
        description: 'Material grades and rates',
      },
      {
        title: 'Machines',
        href: '/master-data/machines',
        icon: Wrench,
        description: 'Machine types and rates',
      },
      {
        title: 'Conversion Rates',
        href: '/master-data/conversion',
        icon: TrendingUp,
        description: 'Volume-based conversion rates',
      },
      {
        title: 'Surface Treatment',
        href: '/master-data/surface-treatment',
        icon: Package,
        description: 'Coating and finishing rates',
      },
      {
        title: 'Testing & Inspection',
        href: '/master-data/testing',
        icon: TestTube,
        description: 'Testing and QA rates',
      },
    ],
  },
  {
    title: 'Analytics',
    href: '/analytics',
    icon: BarChart3,
    description: 'Reports and insights',
    children: [
      {
        title: 'Cost Analysis',
        href: '/analytics/cost',
        icon: TrendingUp,
        description: 'Cost breakdown and trends',
      },
      {
        title: 'Volume Sensitivity',
        href: '/analytics/volume',
        icon: BarChart3,
        description: 'Volume impact analysis',
      },
      {
        title: 'Quote History',
        href: '/analytics/history',
        icon: ClipboardList,
        description: 'Historical quote comparison',
      },
    ],
  },
  {
    title: 'Users',
    href: '/users',
    icon: Users,
    description: 'User management',
  },
  {
    title: 'Settings',
    href: '/settings',
    icon: Settings,
    description: 'Application settings',
    children: [
      {
        title: 'General',
        href: '/settings/general',
        icon: Settings,
        description: 'General settings',
      },
      {
        title: 'Rate Updates',
        href: '/settings/rates',
        icon: TrendingUp,
        description: 'Update rate cards',
      },
      {
        title: 'Approval Workflow',
        href: '/settings/workflow',
        icon: ClipboardList,
        description: 'Configure approval chain',
      },
    ],
  },
] as const;

/**
 * Get navigation items by section
 */
export function getNavigationBySection(section: 'main' | 'settings' | 'master-data'): NavigationItem[] {
  switch (section) {
    case 'main':
      return NAVIGATION.filter(
        (item) => !['Settings', 'Master Data'].includes(item.title)
      );
    case 'settings':
      return NAVIGATION.filter((item) => item.title === 'Settings');
    case 'master-data':
      return NAVIGATION.filter((item) => item.title === 'Master Data');
    default:
      return NAVIGATION;
  }
}

/**
 * Get flat navigation list (including children)
 */
export function getFlatNavigation(): Omit<NavigationItem, 'children'>[] {
  const flat: Omit<NavigationItem, 'children'>[] = [];

  NAVIGATION.forEach((item) => {
    flat.push({
      title: item.title,
      href: item.href,
      icon: item.icon,
      description: item.description,
      badge: item.badge,
    });

    if (item.children) {
      item.children.forEach((child) => {
        flat.push(child);
      });
    }
  });

  return flat;
}
