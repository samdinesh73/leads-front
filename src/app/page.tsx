'use client';

import React, { useCallback, useEffect, useState } from 'react';
import type {
  AdminKpis,
  Lead,
  TelecallerAgent,
  TelecallerKpis,
  User,
} from '@/types/crm';
import {
  fetchAgents,
  fetchLeads,
  fetchMe,
  logoutRequest,
  setStoredToken,
} from '@/lib/api';
import { LoginView } from '@/components/LoginView';
import { Header } from '@/components/Header';
import {
  Sidebar,
  type AdminSection,
  type NavSection,
  type TelecallerSection,
} from '@/components/Sidebar';
import { AdminDashboard } from '@/components/AdminDashboard';
import { TelecallerWorkspace } from '@/components/TelecallerWorkspace';
import { useToast } from '@/components/ToastProvider';

const SECTION_META: Record<NavSection, { title: string; subtitle: string }> = {
  dashboard: {
    title: 'Dashboard',
    subtitle: 'KPIs, lead pipeline breakdown, and recent CRM activity',
  },
  leads: {
    title: 'Leads',
    subtitle: 'Search, filter, assign, sort, and inspect call history',
  },
  telecallers: {
    title: 'Telecallers',
    subtitle: 'Manage telecaller accounts, workload, and calling activity',
  },
  import: {
    title: 'Import',
    subtitle: 'Upload CSV lead sheets, seed demo leads, or add entries',
  },
};

const EMPTY_ADMIN_KPIS: AdminKpis = {
  totalLeads: 0,
  unassignedLeads: 0,
  dueToday: 0,
  siteVisits: 0,
  closedDeals: 0,
};

const EMPTY_TC_KPIS: TelecallerKpis = {
  dueToday: 0,
  newLeads: 0,
  callsToday: 0,
  totalAssigned: 0,
};

export default function HomePage() {
  const { showToast } = useToast();
  const [user, setUser] = useState<User | null>(null);
  const [authChecking, setAuthChecking] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const [leads, setLeads] = useState<Lead[]>([]);
  const [agents, setAgents] = useState<TelecallerAgent[]>([]);
  const [adminKpis, setAdminKpis] = useState<AdminKpis>(EMPTY_ADMIN_KPIS);
  const [tcKpis, setTcKpis] = useState<TelecallerKpis>(EMPTY_TC_KPIS);
  const [activeSection, setActiveSection] = useState<NavSection>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const loadWorkspaceData = useCallback(
    async (activeUser: User) => {
      setRefreshing(true);
      try {
        if (activeUser.role === 'ADMIN') {
          const [leadsRes, agentsRes] = await Promise.all([
            fetchLeads(),
            fetchAgents(),
          ]);
          setLeads(leadsRes.leads);
          setAdminKpis(leadsRes.kpis as AdminKpis);
          setAgents(agentsRes.agents);
        } else {
          const leadsRes = await fetchLeads();
          setLeads(leadsRes.leads);
          setTcKpis(leadsRes.kpis as TelecallerKpis);
        }
      } catch (err) {
        showToast(
          err instanceof Error ? err.message : 'Failed to load CRM data.',
          'error'
        );
      } finally {
        setRefreshing(false);
      }
    },
    [showToast]
  );

  useEffect(() => {
    async function restoreSession() {
      try {
        const { user: verifiedUser } = await fetchMe();
        setUser(verifiedUser);
        await loadWorkspaceData(verifiedUser);
      } catch {
        setStoredToken(null);
        setUser(null);
      } finally {
        setAuthChecking(false);
      }
    }
    restoreSession();
  }, [loadWorkspaceData]);

  async function handleLoginSuccess(token: string, loggedInUser: User) {
    setStoredToken(token);
    setUser(loggedInUser);
    await loadWorkspaceData(loggedInUser);
    showToast(`Welcome back, ${loggedInUser.name}!`, 'success');
  }

  function handleLogout() {
    void logoutRequest();
    setStoredToken(null);
    setUser(null);
    setLeads([]);
    setAgents([]);
    showToast('Signed out cleanly.', 'info');
  }

  if (authChecking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f6f7f9]">
        <div className="text-center space-y-2.5">
          <div className="w-6 h-6 border-2 border-[#08306e] border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs font-medium text-[#6b7280]">
            Loading Leads Operations...
          </p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <LoginView onSuccess={handleLoginSuccess} />;
  }

  const resolvedSection: NavSection =
    user.role === 'ADMIN'
      ? activeSection
      : activeSection === 'dashboard' || activeSection === 'leads'
        ? activeSection
        : 'dashboard';
  const headerMeta = SECTION_META[resolvedSection];

  return (
    <div className="min-h-screen flex bg-[#f6f7f9]">
      <Sidebar
        role={user.role}
        activeSection={resolvedSection}
        onSelectSection={setActiveSection}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        counts={{
          leads: leads.length,
          unassigned: adminKpis.unassignedLeads,
          agents: agents.length,
          dueToday: tcKpis.dueToday,
        }}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        <Header
          user={user}
          sectionTitle={headerMeta.title}
          sectionSubtitle={headerMeta.subtitle}
          onOpenMenu={() => setMobileMenuOpen(true)}
          onLogout={handleLogout}
          onRefresh={() => loadWorkspaceData(user)}
          refreshing={refreshing}
        />

        <main className="flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-6 py-5">
          {user.role === 'ADMIN' ? (
            <AdminDashboard
              leads={leads}
              agents={agents}
              kpis={adminKpis}
              activeSection={resolvedSection as AdminSection}
              onSectionChange={(sec) => setActiveSection(sec)}
              onRefresh={() => loadWorkspaceData(user)}
            />
          ) : (
            <TelecallerWorkspace
              user={user}
              leads={leads}
              kpis={tcKpis}
              activeSection={resolvedSection as TelecallerSection}
              onSectionChange={(sec) => setActiveSection(sec)}
              onRefresh={() => loadWorkspaceData(user)}
            />
          )}
        </main>
      </div>
    </div>
  );
}
