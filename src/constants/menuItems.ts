import {
  Home,
  LayoutDashboard,
  Users,
  Store,
  ShoppingBag,
  Image,
  History,
  Ticket,
  Undo2,
  Star,
  Wallet,
  MessageSquare,
  BellDotIcon,
  Gift,
  RotateCcw,
  BarChart3,
  UserCog,
  Tag,
  Settings,
  FileText,
  HelpCircle,
  Flame,
  Coins,
} from 'lucide-react'

export const menuItems = [
  {
    name: 'Dashboard',
    icon: LayoutDashboard,
    path: '/admin',
    permission: 'view_dashboard',
  },
  {
    name: 'Vendors',
    icon: Store,
    path: '/admin/vendors',
  },
  {
    name: 'Users',
    icon: Users,
    path: '/admin/users',
  },
  {
    name: 'Orders',
    icon: ShoppingBag,
    path: '/admin/orders',
    permission: 'view_orders',
  },
  {
    name: 'Products',
    icon: Home,
    path: '/admin/products',
    permission: 'view_products',
    children: [
      {
        name: 'Product List',
        icon: Home,
        path: '/admin/products',
        permission: 'view_products',
      },
      {
        name: 'Variants',
        icon: ShoppingBag,
        path: '/admin/variants',
        permission: 'view_variants',
      },
      {
        name: 'Expiry',
        icon: History,
        path: '/admin/products-expiry',
        permission: 'view_products',
      },
    ],
  },
  {
    name: 'Categories',
    icon: Home,
    permission: 'view_categories',
    children: [
      {
        name: 'Title Category',
        icon: Home,
        path: '/admin/categories',
        permission: 'view_products',
      },
      {
        name: 'Main Category',
        icon: Home,
        path: '/admin/main-categories',
        permission: 'create_product',
      },
      {
        name: 'Sub Category',
        icon: Home,
        path: '/admin/sub-categories',
        permission: 'create_product',
      },
    ],
  },
  {
    name: 'Brands',
    icon: Tag,
    path: '/admin/brands',
    permission: 'view_products',
  },

  {
    name: 'Banner',
    icon: Image,
    path: '/admin/banners',
  },
  {
    name: 'Notifications',
    icon: BellDotIcon,
    path: '/admin/notifications',
  },
  {
    name: 'Support',
    icon: MessageSquare,
    path: '/admin/support',
  },
  {
    name: 'Reports',
    icon: BarChart3,
    path: '/admin/reports',
    permission: 'view_dashboard',
  },

  {
    name: 'Subadmins',
    icon: UserCog,
    path: '/admin/subadmins',
  },
  {
    name: 'Affiliates',
    icon: Users,
    path: '/admin/affiliates',
  },

  {
    name: 'Commissions',
    icon: Wallet,
    path: '/admin/commissions',
    permission: 'view_products',
  },
  {
    name: 'Offers',
    icon: Store,
    path: '/admin/offers',
  },
  {
    name: 'Deal of the Day',
    icon: Flame,
    path: '/admin/deals',
  },
  {
    name: 'Coupons',
    icon: Ticket,
    path: '/admin/coupons',
    permission: 'view_coupons',
  },
  {
    name: 'Returns',
    icon: Undo2,
    path: '/admin/returns',
    permission: 'view_returns',
  },
  {
    name: 'Return Options',
    icon: Undo2,
    path: '/admin/return-options',
    permission: 'view_returns',
  },
  {
    name: 'Reviews',
    icon: Star,
    path: '/admin/reviews',
    permission: 'view_reviews',
  },
  {
    name: 'Testimonials',
    icon: MessageSquare,
    path: '/admin/testimonials',
  },
  {
    name: 'Payouts',
    icon: Wallet,
    path: '/admin/payouts',
    permission: 'view_payouts',
  },

  {
    name: 'Audit Logs',
    icon: History,
    path: '/admin/audit-logs',
    permission: 'view_audit_logs',
  },
  {
    name: 'Rewards',
    icon: Gift,
    path: '/admin/rewards',
  },
  {
    name: 'Coin Rewards',
    icon: Coins,
    path: '/admin/coin-rewards',
  },
  {
    name: 'Refer & Earn',
    icon: Gift,
    path: '/admin/referrals',
  },
  {
    name: 'Refunds',
    icon: RotateCcw,
    path: '/admin/refunds',
  },
  {
    name: 'CMS',
    icon: FileText,
    permission: 'view_cms',
    path: '/admin/cms/pages',
    children: [
      {
        name: 'Pages',
        icon: FileText,
        path: '/admin/cms/pages',
        permission: 'view_cms',
      },
      {
        name: 'FAQs',
        icon: HelpCircle,
        path: '/admin/cms/faqs',
        permission: 'view_cms',
      },
    ],
  },
  {
    name: 'Settings',
    icon: Settings,
    path: '/admin/settings',
  },
]
