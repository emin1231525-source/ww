'use client';

import { Fragment } from 'react';
import { Menu, Transition } from '@headlessui/react';
import {
  Bars3Icon,
  BellIcon,
  UserCircleIcon,
  ArrowRightOnRectangleIcon,
  Cog6ToothIcon,
} from '@heroicons/react/24/outline';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import authService, { type AuthUser } from '@/lib/auth';
import { clsx } from 'clsx';

interface HeaderProps {
  onMenuClick: () => void;
  user: AuthUser;
}

export default function Header({ onMenuClick, user }: HeaderProps) {
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await authService.logout();
      authService.clearUser();
      toast.success('Erfolgreich abgemeldet');
      router.push('/auth/login');
    } catch {
      // Clear locally even if API call fails
      authService.clearUser();
      router.push('/auth/login');
    }
  };

  return (
    <header className="bg-white border-b border-gray-200 shadow-sm">
      <div className="flex items-center justify-between px-4 py-3 sm:px-6">
        {/* Left: hamburger + breadcrumb area */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onMenuClick}
            className="lg:hidden -m-2.5 p-2.5 text-gray-700 hover:text-rail-primary"
          >
            <span className="sr-only">Seitenleiste oeffnen</span>
            <Bars3Icon className="h-6 w-6" />
          </button>
        </div>

        {/* Right: notifications + user menu */}
        <div className="flex items-center gap-3">
          {/* Notifications */}
          <button
            type="button"
            className="relative p-2 text-gray-500 hover:text-rail-primary rounded-full hover:bg-gray-100 transition-colors"
          >
            <span className="sr-only">Benachrichtigungen</span>
            <BellIcon className="h-5 w-5" />
            {/* Unread badge */}
            <span className="absolute top-1.5 right-1.5 block h-2 w-2 rounded-full bg-rail-secondary ring-2 ring-white" />
          </button>

          {/* User menu */}
          <Menu as="div" className="relative">
            <Menu.Button className="flex items-center gap-2 p-1 rounded-full hover:bg-gray-100 transition-colors">
              <div className="h-8 w-8 rounded-full bg-rail-primary flex items-center justify-center">
                <span className="text-xs font-semibold text-white">
                  {user.firstName?.[0]}{user.lastName?.[0]}
                </span>
              </div>
              <div className="hidden sm:block text-left">
                <p className="text-sm font-medium text-gray-900">
                  {user.firstName} {user.lastName}
                </p>
                <p className="text-xs text-gray-500 capitalize">
                  {user.role?.replace(/_/g, ' ')}
                </p>
              </div>
            </Menu.Button>

            <Transition
              as={Fragment}
              enter="transition ease-out duration-100"
              enterFrom="transform opacity-0 scale-95"
              enterTo="transform opacity-100 scale-100"
              leave="transition ease-in duration-75"
              leaveFrom="transform opacity-100 scale-100"
              leaveTo="transform opacity-0 scale-95"
            >
              <Menu.Items className="absolute right-0 z-10 mt-2 w-52 origin-top-right rounded-xl bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none divide-y divide-gray-100">
                <div className="px-4 py-3">
                  <p className="text-xs text-gray-500">Angemeldet als</p>
                  <p className="text-sm font-medium text-gray-900 truncate">{user.email}</p>
                </div>

                <div className="py-1">
                  <Menu.Item>
                    {({ active }) => (
                      <button
                        onClick={() => router.push('/profile')}
                        className={clsx(
                          'flex w-full items-center px-4 py-2 text-sm text-gray-700 gap-2',
                          active && 'bg-gray-50',
                        )}
                      >
                        <UserCircleIcon className="h-4 w-4" />
                        Mein Profil
                      </button>
                    )}
                  </Menu.Item>
                  <Menu.Item>
                    {({ active }) => (
                      <button
                        onClick={() => router.push('/settings')}
                        className={clsx(
                          'flex w-full items-center px-4 py-2 text-sm text-gray-700 gap-2',
                          active && 'bg-gray-50',
                        )}
                      >
                        <Cog6ToothIcon className="h-4 w-4" />
                        Einstellungen
                      </button>
                    )}
                  </Menu.Item>
                </div>

                <div className="py-1">
                  <Menu.Item>
                    {({ active }) => (
                      <button
                        onClick={handleLogout}
                        className={clsx(
                          'flex w-full items-center px-4 py-2 text-sm text-rail-secondary gap-2',
                          active && 'bg-gray-50',
                        )}
                      >
                        <ArrowRightOnRectangleIcon className="h-4 w-4" />
                        Abmelden
                      </button>
                    )}
                  </Menu.Item>
                </div>
              </Menu.Items>
            </Transition>
          </Menu>
        </div>
      </div>
    </header>
  );
}
