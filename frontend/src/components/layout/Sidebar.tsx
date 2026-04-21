'use client';

import { Fragment } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Dialog, Transition } from '@headlessui/react';
import {
  XMarkIcon,
  HomeIcon,
  UsersIcon,
  DocumentCheckIcon,
  CalendarDaysIcon,
  ClipboardDocumentListIcon,
  SparklesIcon,
  ChartBarIcon,
  Cog6ToothIcon,
  BriefcaseIcon,
} from '@heroicons/react/24/outline';
import type { AuthUser } from '@/lib/auth';
import { clsx } from 'clsx';

interface SidebarProps {
  open: boolean;
  onClose: () => void;
  user: AuthUser;
}

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: HomeIcon, roles: ['*'] },
  { name: 'Mitarbeiter', href: '/employees', icon: UsersIcon, roles: ['super_admin', 'verwaltung_hr', 'geschaeftsfuehrung'] },
  { name: 'Zertifikate', href: '/certificates', icon: DocumentCheckIcon, roles: ['super_admin', 'verwaltung_hr', 'disposition', 'mitarbeiter'] },
  { name: 'Disposition', href: '/shifts', icon: CalendarDaysIcon, roles: ['super_admin', 'disposition', 'geschaeftsfuehrung'] },
  { name: 'Auftraege', href: '/orders', icon: ClipboardDocumentListIcon, roles: ['super_admin', 'disposition', 'geschaeftsfuehrung', 'ressourcenmanagement'] },
  { name: 'JARVIS Briefings', href: '/briefings', icon: SparklesIcon, roles: ['*'] },
  { name: 'Berichte', href: '/reports', icon: ChartBarIcon, roles: ['super_admin', 'geschaeftsfuehrung', 'finanzabteilung', 'buchhaltung'] },
  { name: 'Ressourcen', href: '/resources', icon: BriefcaseIcon, roles: ['super_admin', 'ressourcenmanagement', 'disposition'] },
  { name: 'Einstellungen', href: '/settings', icon: Cog6ToothIcon, roles: ['super_admin'] },
];

function hasAccess(navRoles: string[], userRole: string): boolean {
  return navRoles.includes('*') || navRoles.includes(userRole);
}

function SidebarContent({ user, onClose }: { user: AuthUser; onClose?: () => void }) {
  const pathname = usePathname();

  return (
    <div className="flex flex-col h-full bg-rail-dark">
      {/* Logo */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-700">
        <div>
          <h1 className="text-xl font-bold text-white tracking-wide">RailOps</h1>
          <p className="text-xs text-gray-400">Eisenbahndienstleistungen</p>
        </div>
        {onClose && (
          <button onClick={onClose} className="lg:hidden text-gray-400 hover:text-white">
            <XMarkIcon className="h-6 w-6" />
          </button>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
        {navigation
          .filter((item) => hasAccess(item.roles, user.role))
          .map((item) => {
            const isActive = pathname?.startsWith(item.href);
            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={onClose}
                className={clsx(
                  'group flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-all duration-150',
                  isActive
                    ? 'bg-rail-secondary text-white shadow-sm'
                    : 'text-gray-300 hover:bg-gray-700 hover:text-white',
                )}
              >
                <item.icon
                  className={clsx(
                    'mr-3 h-5 w-5 flex-shrink-0 transition-colors',
                    isActive ? 'text-white' : 'text-gray-400 group-hover:text-white',
                  )}
                />
                {item.name}
              </Link>
            );
          })}
      </nav>

      {/* User info */}
      <div className="px-4 py-4 border-t border-gray-700">
        <div className="flex items-center">
          <div className="flex-shrink-0">
            <div className="h-9 w-9 rounded-full bg-rail-secondary flex items-center justify-center">
              <span className="text-sm font-medium text-white">
                {user.firstName?.[0]}{user.lastName?.[0]}
              </span>
            </div>
          </div>
          <div className="ml-3 min-w-0">
            <p className="text-sm font-medium text-white truncate">
              {user.firstName} {user.lastName}
            </p>
            <p className="text-xs text-gray-400 truncate capitalize">
              {user.role?.replace(/_/g, ' ')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Sidebar({ open, onClose, user }: SidebarProps) {
  return (
    <>
      {/* Mobile sidebar */}
      <Transition.Root show={open} as={Fragment}>
        <Dialog as="div" className="relative z-50 lg:hidden" onClose={onClose}>
          <Transition.Child
            as={Fragment}
            enter="transition-opacity ease-linear duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="transition-opacity ease-linear duration-300"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black/60" />
          </Transition.Child>

          <div className="fixed inset-0 flex">
            <Transition.Child
              as={Fragment}
              enter="transition ease-in-out duration-300 transform"
              enterFrom="-translate-x-full"
              enterTo="translate-x-0"
              leave="transition ease-in-out duration-300 transform"
              leaveFrom="translate-x-0"
              leaveTo="-translate-x-full"
            >
              <Dialog.Panel className="relative flex w-72 max-w-xs flex-1">
                <SidebarContent user={user} onClose={onClose} />
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </Dialog>
      </Transition.Root>

      {/* Desktop sidebar */}
      <div className="hidden lg:flex lg:flex-shrink-0">
        <div className="flex flex-col w-64">
          <SidebarContent user={user} />
        </div>
      </div>
    </>
  );
}
