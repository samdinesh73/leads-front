'use client';

import React from 'react';
import type { UserRole } from '@/types/crm';

export type AdminSection = 'dashboard' | 'leads' | 'telecallers' | 'import';
export type TelecallerSection = 'dashboard' | 'leads';
export type NavSection = AdminSection | TelecallerSection;

interface SidebarProps {
  role: UserRole;
  activeSection: NavSection;
  onSelectSection: (section: NavSection) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  counts: {
    leads: number;
    unassigned: number;
    agents: number;
    dueToday: number;
  };
}

interface NavItem {
  key: NavSection;
  label: string;
  description: string;
  badge?: number;
  badgeTone?: 'default' | 'warning';
  icon: React.ReactNode;
}

export function Sidebar({
  role,
  activeSection,
  onSelectSection,
  mobileOpen,
  onCloseMobile,
  counts,
}: SidebarProps) {
  const adminItems: NavItem[] = [
    {
      key: 'dashboard',
      label: 'Dashboard',
      description: 'KPIs & pipeline overview',
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
          />
        </svg>
      ),
    },
    {
      key: 'leads',
      label: 'Leads',
      description: 'Directory & assignment',
      badge: counts.leads,
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
          />
        </svg>
      ),
    },
    {
      key: 'telecallers',
      label: 'Telecallers',
      description: 'Roster & performance',
      badge: counts.agents,
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
          />
        </svg>
      ),
    },
    {
      key: 'import',
      label: 'Import',
      description: 'CSV upload & manual add',
      badge: counts.unassigned > 0 ? counts.unassigned : undefined,
      badgeTone: 'warning',
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
          />
        </svg>
      ),
    },
  ];

  const telecallerItems: NavItem[] = [
    {
      key: 'dashboard',
      label: 'Dashboard',
      description: 'Today summary & KPIs',
      badge: counts.dueToday > 0 ? counts.dueToday : undefined,
      badgeTone: 'warning',
      icon: adminItems[0].icon,
    },
    {
      key: 'leads',
      label: 'Leads',
      description: 'My calling queue',
      badge: counts.leads,
      icon: adminItems[1].icon,
    },
  ];

  const items = role === 'ADMIN' ? adminItems : telecallerItems;

  const navContent = (
    <div className="flex flex-col h-full bg-white border-r border-[#dce1e7]">
      {/* Brand Lockup */}
      <div className="px-4 py-3.5 border-b border-[#eceff3] flex items-center justify-between gap-2">
        <div className="flex items-center gap-3 min-w-0">
          <img
            src="/lead-logo.png"
            alt="Leads CRM"
            className="h-8 w-auto object-contain shrink-0"
          />
          <div className="min-w-0">
            <div className="text-xs font-semibold text-[#111827] truncate">
              Leads CRM
            </div>
            <div className="text-[10px] text-[#6b7280] uppercase tracking-wider font-medium">
              {role === 'ADMIN' ? 'Admin Control' : 'Telecaller Desk'}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close navigation menu"
          className="lg:hidden p-1 rounded-[3px] text-[#6b7280] hover:text-[#111827] hover:bg-[#f6f7f9] cursor-pointer"
        >
          ✕
        </button>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        <div className="px-2 pb-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#9ca3af]">
          Workspace
        </div>
        {items.map((item) => {
          const isActive = activeSection === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => {
                onSelectSection(item.key);
                onCloseMobile();
              }}
              className={`w-full text-left px-3 py-2.5 rounded-[3px] border transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                isActive
                  ? 'bg-[#f4f6f9] border-[#cdd6e4] border-l-[3px] border-l-[#08306e] text-[#08306e]'
                  : 'bg-transparent border-transparent hover:bg-[#fafbfc] hover:border-[#eceff3] text-[#374151]'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className={isActive ? 'text-[#08306e]' : 'text-[#6b7280]'}>
                  {item.icon}
                </span>
                <div className="min-w-0">
                  <div
                    className={`text-xs font-semibold truncate ${
                      isActive ? 'text-[#08306e]' : 'text-[#111827]'
                    }`}
                  >
                    {item.label}
                  </div>
                  <div className="text-[10px] text-[#6b7280] truncate">
                    {item.description}
                  </div>
                </div>
              </div>

              {typeof item.badge === 'number' && (
                <span
                  className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-[3px] tabular-nums shrink-0 border ${
                    item.badgeTone === 'warning'
                      ? 'bg-[#faf8f4] text-[#78350f] border-[#e5dcc8]'
                      : isActive
                        ? 'bg-white text-[#08306e] border-[#cdd6e4]'
                        : 'bg-[#f6f7f9] text-[#4b5563] border-[#dce1e7]'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer Note */}
      <div className="px-4 py-3 border-t border-[#eceff3] text-[11px] text-[#6b7280]">
        <div className="font-medium text-[#374151]">CRM &amp; Call Desk</div>
        <div className="text-[10px] text-[#9ca3af] mt-0.5">
          {role === 'ADMIN'
            ? 'Manage leads, agents & CSV imports'
            : 'Follow-ups & call tracking'}
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside className="hidden lg:block w-60 shrink-0">
        <div className="sticky top-0 h-screen">{navContent}</div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#0f172a]/40"
            onClick={onCloseMobile}
          />
          <aside className="relative w-64 max-w-[82vw] h-full z-10 shadow-xl">
            {navContent}
          </aside>
        </div>
      )}
    </>
  );
}
