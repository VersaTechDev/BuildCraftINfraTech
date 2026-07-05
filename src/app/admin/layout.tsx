'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { 
  LayoutDashboard, 
  TableProperties, 
  ImageUp, 
  Home, 
  LogOut, 
  Database,
  Building2,
  HardHat
} from 'lucide-react';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  // Don't show sidebar on login page
  if (pathname === '/admin/login') {
    return <div className="min-h-screen bg-zinc-950 text-white flex flex-col">{children}</div>;
  }

  const handleLogout = () => {
    // Clear admin auth token
    localStorage.removeItem('admin_authenticated');
    router.push('/admin/login');
  };

  const navItems = [
    { name: 'Overview Stats', href: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Manage Bookings', href: '/admin/bookings', icon: TableProperties },
    { name: 'Projects CMS', href: '/admin/projects', icon: ImageUp },
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex flex-col md:flex-row">
      {/* Sidebar Nav */}
      <aside className="w-full md:w-64 border-b md:border-b-0 md:border-r border-zinc-900 bg-zinc-900/10 flex flex-col shrink-0">
        {/* Branding header */}
        <div className="p-6 border-b border-zinc-900 flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded bg-white overflow-hidden">
            <img src="/ARlogo.png" alt="AR Buildcraft" className="h-full w-full object-cover" />
          </div>
          <div>
            <h1 className="text-md font-bold text-white tracking-tight">AR BUILDCRAFT</h1>
            <p className="text-[9px] uppercase tracking-wider text-amber-500 font-semibold">Admin Panel</p>
          </div>
        </div>

        {/* Links */}
        <nav className="p-4 flex-grow space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                  isActive
                    ? 'bg-amber-500 text-black font-semibold shadow-md shadow-amber-500/5'
                    : 'text-gray-400 hover:bg-zinc-900 hover:text-white'
                }`}
              >
                <Icon className="h-4.5 w-4.5" />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Footer Actions */}
        <div className="p-4 border-t border-zinc-900 space-y-1">
          <Link
            href="/"
            className="flex items-center gap-3 px-4 py-2.5 text-xs text-gray-400 hover:text-white rounded-lg hover:bg-zinc-900 transition-colors"
          >
            <Home className="h-4 w-4" />
            <span>Visit Public Site</span>
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-2.5 text-xs text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors text-left"
          >
            <LogOut className="h-4 w-4" />
            <span>Logout Panel</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-grow p-6 md:p-10 overflow-y-auto">{children}</main>
    </div>
  );
}
