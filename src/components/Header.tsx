'use client';

import React from 'react';
import type { User } from '@/types/crm';

interface HeaderProps {
  user: User;
  sectionTitle: string;
  sectionSubtitle: string;
  onOpenMenu: () => void;
  onLogout: () => void;
  onRefresh: () => void;
  refreshing: boolean;
}

export function Header({
  user,
  sectionTitle,
  sectionSubtitle,
  onOpenMenu,
  onLogout,
  onRefresh,
  refreshing,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-white border-b border-[#dce1e7]">
      <div className="px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
        {/* Mobile Menu + Active Section Title */}
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onOpenMenu}
            aria-label="Open navigation menu"
            className="lg:hidden p-1.5 rounded-[3px] border border-[#c7cfd9] bg-white hover:bg-[#f6f7f9] text-[#374151] cursor-pointer"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>

          <img
            src="/lead-logo.png"
            alt="Leads CRM"
            className="h-7 w-auto object-contain shrink-0 lg:hidden"
          />

          <div className="min-w-0">
            <div className="text-sm font-semibold text-[#111827] tracking-tight truncate">
              {sectionTitle}
            </div>
            <div className="text-[11px] text-[#6b7280] truncate">
              {sectionSubtitle}
            </div>
          </div>
        </div>

        {/* Account & Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 px-2.5 py-1.5 bg-[#f6f7f9] border border-[#dce1e7] rounded-[3px] text-xs">
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                user.role === 'ADMIN' ? 'bg-[#08306e]' : 'bg-[#16732d]'
              }`}
            />
            <span className="font-medium text-[#111827]">{user.name}</span>
            <span className="text-[10px] uppercase tracking-wider font-semibold text-[#6b7280]">
              {user.role === 'ADMIN' ? 'Admin' : 'Caller'}
            </span>
          </div>

          <button
            type="button"
            onClick={onRefresh}
            disabled={refreshing}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#374151] hover:text-[#08306e] px-3 py-1.5 rounded-[3px] border border-[#c7cfd9] bg-white hover:bg-[#f6f7f9] transition-colors disabled:opacity-50 cursor-pointer"
          >
            <svg
              className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`}
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              />
            </svg>
            Refresh
          </button>

          <button
            type="button"
            onClick={onLogout}
            className="text-xs font-medium text-[#4b5563] hover:text-[#991b1b] px-3 py-1.5 rounded-[3px] border border-[#dce1e7] bg-white hover:bg-[#fef2f2] hover:border-[#fecaca] transition-colors cursor-pointer"
          >
            Sign out
          </button>
        </div>
      </div>
    </header>
  );
}
