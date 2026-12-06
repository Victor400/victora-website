import { useEffect, useMemo, useState } from 'react';

import QuickActions from '../components/crm/QuickActions';
import RecentActivity from '../components/crm/RecentActivity';
import RecentOpportunities from '../components/crm/RecentOpportunities';
import { getOpportunityForecast } from '../services/opportunityService';
import { API_ENDPOINTS } from '../utils/constants';
import { formatValue } from '../utils/formatters';

const PAGE_SIZE = 5;
const REFRESH_INTERVAL = 30000;
const SEARCH_DEBOUNCE = 350;

const stageStyles = {
  new: 'border-slate-200 bg-slate-50/80 text-slate-700',
  qualified: 'border-cyan-200 bg-cyan-50/80 text-cyan-700',
  discovery_scheduled: 'border-blue-200 bg-blue-50/80 text-blue-700',
  follow_up: 'border-violet-200 bg-violet-50/80 text-violet-700',
  proposal_pending: 'border-orange-200 bg-orange-50/80 text-orange-700',
  proposal_sent: 'border-amber-200 bg-amber-50/80 text-amber-700',
  won: 'border-emerald-200 bg-emerald-50/80 text-emerald-700',
  lost: 'border-red-200 bg-red-50/80 text-red-700',
};

const initialOpportunityMetrics = {
  total_opportunities: 0,
  open_opportunities: 0,
  won_opportunities: 0,
  lost_opportunities: 0,
  pipeline_value: '0.00',
  forecast_value: '0.00',
  won_revenue: '0.00',
};

const leadCategoryOptions = [
  { value: 'low_priority', label: 'Low Priority' },
  { value: 'medium_priority', label: 'Medium Priority' },
  { value: 'high_priority', label: 'High Priority' },
  { value: 'qualified_opportunity', label: 'Qualified Opportunity' },
];

const leadTemperatureOptions = [
  { value: 'cold', label: 'Cold' },
  { value: 'warm', label: 'Warm' },
  { value: 'hot', label: 'Hot' },
];

function formatCurrency(value) {
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
    maximumFractionDigits: 0,
  }).format(Number(value || 0));
}

export default function CRM() {
  const [dashboardData, setDashboardData] = useState(null);

  const [opportunityMetrics, setOpportunityMetrics] = useState(
    initialOpportunityMetrics,
  );

  const [activeFilter, setActiveFilter] = useState('all');
  const [leadCategoryFilter, setLeadCategoryFilter] = useState('all');
  const [leadTemperatureFilter, setLeadTemperatureFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOption, setSortOption] = useState('date_desc');
  const [currentPage, setCurrentPage] = useState(1);

  const [crmLeads, setCrmLeads] = useState([]);
  const [isLoadingLeads, setIsLoadingLeads] = useState(true);
  const [leadListError, setLeadListError] = useState('');
  const [leadRefreshKey, setLeadRefreshKey] = useState(0);

  const [errorMessage, setErrorMessage] = useState('');
  const [opportunityError, setOpportunityError] = useState('');
  const [isRefreshing, setIsRefreshing] = useState(false);

  async function fetchDashboardData() {
    try {
      const response = await fetch(API_ENDPOINTS.crmDashboard, {
        credentials: 'include',
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.message || 'Unable to load CRM dashboard data.');
      }

      setDashboardData(data);
      setErrorMessage('');
    } catch (error) {
      console.error('Unable to load CRM dashboard:', error);

      setErrorMessage(
        'Unable to load CRM dashboard. Please make sure the backend server is running.',
      );
    }
  }

  async function fetchOpportunityMetrics() {
    try {
      const data = await getOpportunityForecast();

      setOpportunityMetrics({
        ...initialOpportunityMetrics,
        ...data,
      });

      setOpportunityError('');
    } catch (error) {
      console.error('Unable to load opportunity metrics:', error);

      setOpportunityError('Opportunity forecast metrics could not be loaded.');
    }
  }

  async function refreshDashboard() {
    try {
      setIsRefreshing(true);

      await Promise.all([fetchDashboardData(), fetchOpportunityMetrics()]);

      setLeadRefreshKey((key) => key + 1);
    } finally {
      setIsRefreshing(false);
    }
  }

  useEffect(() => {
    refreshDashboard();

    const intervalId = setInterval(refreshDashboard, REFRESH_INTERVAL);

    return () => clearInterval(intervalId);
  }, []);

  // Retrieve leads from the backend using the selected search and filters.
  useEffect(() => {
    const controller = new AbortController();

    const timeoutId = setTimeout(async () => {
      try {
        setIsLoadingLeads(true);
        setLeadListError('');

        const params = new URLSearchParams();

        if (searchTerm.trim()) {
          params.set('search', searchTerm.trim());
        }

        if (activeFilter !== 'all') {
          params.set('status', activeFilter);
        }

        if (leadCategoryFilter !== 'all') {
          params.set('lead_category', leadCategoryFilter);
        }

        if (leadTemperatureFilter !== 'all') {
          params.set('lead_temperature', leadTemperatureFilter);
        }

        const queryString = params.toString();

        const url = queryString
          ? `${API_ENDPOINTS.crmLeads}?${queryString}`
          : API_ENDPOINTS.crmLeads;

        const response = await fetch(url, {
          credentials: 'include',
          signal: controller.signal,
        });

        const data = await response.json().catch(() => ({}));

        if (!response.ok) {
          throw new Error(data.message || 'Unable to load CRM leads.');
        }

        setCrmLeads(data.leads || []);
      } catch (error) {
        if (error.name === 'AbortError') {
          return;
        }

        console.error('Unable to load CRM leads:', error);
        setLeadListError('Unable to load leads. Please try again.');
      } finally {
        if (!controller.signal.aborted) {
          setIsLoadingLeads(false);
        }
      }
    }, SEARCH_DEBOUNCE);

    return () => {
      clearTimeout(timeoutId);
      controller.abort();
    };
  }, [
    searchTerm,
    activeFilter,
    leadCategoryFilter,
    leadTemperatureFilter,
    leadRefreshKey,
  ]);

  const summary = dashboardData?.summary || dashboardData || {};
  const leads = dashboardData?.leads || [];
  const pipeline = dashboardData?.pipeline || {};

  const upcomingDiscoveryCalls = dashboardData?.upcoming_discovery_calls || [];

  const recentOpportunities = dashboardData?.recent_opportunities || [];

  const recentActivities = dashboardData?.recent_activities || [];

  // Sorting remains on the client; search and filtering are performed by Django.
  const filteredLeads = useMemo(() => {
    const result = [...crmLeads];

    result.sort((firstLead, secondLead) => {
      if (sortOption === 'score_desc') {
        return (
          Number(secondLead.lead_score || 0) - Number(firstLead.lead_score || 0)
        );
      }

      if (sortOption === 'score_asc') {
        return (
          Number(firstLead.lead_score || 0) - Number(secondLead.lead_score || 0)
        );
      }

      if (sortOption === 'date_asc') {
        return new Date(firstLead.created_at) - new Date(secondLead.created_at);
      }

      return new Date(secondLead.created_at) - new Date(firstLead.created_at);
    });

    return result;
  }, [crmLeads, sortOption]);

  const totalPages = Math.max(1, Math.ceil(filteredLeads.length / PAGE_SIZE));

  const safeCurrentPage = Math.min(currentPage, totalPages);

  const startIndex = (safeCurrentPage - 1) * PAGE_SIZE;

  const currentLeads = filteredLeads.slice(startIndex, startIndex + PAGE_SIZE);

  function handleViewAllLeads() {
    handleFilterChange('all');
    setLeadCategoryFilter('all');
    setLeadTemperatureFilter('all');
    setSearchTerm('');

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        document.getElementById('lead-pipeline')?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      });
    });
  }

  function handleFilterChange(filter) {
    setActiveFilter(filter);
    setCurrentPage(1);
  }

  function handleCategoryFilterChange(event) {
    setLeadCategoryFilter(event.target.value);
    setCurrentPage(1);
  }

  function handleTemperatureFilterChange(event) {
    setLeadTemperatureFilter(event.target.value);
    setCurrentPage(1);
  }

  function handleSearchChange(event) {
    setSearchTerm(event.target.value);
    setCurrentPage(1);
  }

  function handleSortChange(event) {
    setSortOption(event.target.value);
    setCurrentPage(1);
  }

  if (errorMessage) {
    return (
      <section className="min-h-screen bg-slate-50 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-2xl border border-red-200 bg-red-50 p-6">
          <p className="text-sm font-medium text-red-700">{errorMessage}</p>

          <button
            type="button"
            onClick={refreshDashboard}
            disabled={isRefreshing}
            className="mt-4 rounded-xl bg-red-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isRefreshing ? 'Retrying...' : 'Try Again'}
          </button>
        </div>
      </section>
    );
  }

  if (!dashboardData) {
    return (
      <section className="min-h-screen bg-slate-50 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl text-slate-600">
          Loading CRM dashboard...
        </div>
      </section>
    );
  }

  const metricCards = [
    {
      label: 'Total Leads',
      value: summary.total_leads ?? leads.length,
      filter: 'all',
    },
    {
      label: 'New Leads',
      value: summary.new_leads ?? pipeline.new?.count ?? 0,
      filter: 'new',
    },
    {
      label: 'Qualified',
      value: summary.qualified_leads ?? pipeline.qualified?.count ?? 0,
      filter: 'qualified',
    },
    {
      label: 'Discovery',
      value:
        summary.discovery_scheduled_leads ??
        pipeline.discovery_scheduled?.count ??
        0,
      filter: 'discovery_scheduled',
    },
    {
      label: 'Follow-up',
      value: summary.follow_up_leads ?? pipeline.follow_up?.count ?? 0,
      filter: 'follow_up',
    },
    {
      label: 'Proposal Pending',
      value:
        summary.proposal_pending_leads ?? pipeline.proposal_pending?.count ?? 0,
      filter: 'proposal_pending',
    },
    {
      label: 'Proposals Sent',
      value: summary.proposal_sent_leads ?? pipeline.proposal_sent?.count ?? 0,
      filter: 'proposal_sent',
    },
    {
      label: 'Won',
      value: summary.won_leads ?? pipeline.won?.count ?? 0,
      filter: 'won',
    },
    {
      label: 'Lost',
      value: summary.lost_leads ?? pipeline.lost?.count ?? 0,
      filter: 'lost',
    },
  ];

  const executiveMetricCards = [
    {
      label: 'Pipeline Value',
      value: formatCurrency(
        summary.pipeline_value ?? opportunityMetrics.pipeline_value,
      ),
      helper: 'Combined value of open opportunities',
    },
    {
      label: 'Forecast Revenue',
      value: formatCurrency(
        summary.forecast_value ?? opportunityMetrics.forecast_value,
      ),
      helper: 'Weighted by opportunity probability',
    },
    {
      label: 'Won Revenue',
      value: formatCurrency(
        summary.won_revenue ?? opportunityMetrics.won_revenue,
      ),
      helper: 'Revenue from successfully won deals',
    },
    {
      label: 'Discovery Today',
      value: summary.discovery_calls_today ?? 0,
      helper: 'Scheduled discovery calls today',
    },
  ];

  const opportunityMetricCards = [
    {
      label: 'Total Opportunities',
      value:
        summary.total_opportunities ?? opportunityMetrics.total_opportunities,
      helper: 'All tracked sales opportunities',
    },
    {
      label: 'Open Opportunities',
      value:
        summary.open_opportunities ?? opportunityMetrics.open_opportunities,
      helper: 'Active deals excluding won and lost',
    },
    {
      label: 'Pipeline Value',
      value: formatCurrency(
        summary.pipeline_value ?? opportunityMetrics.pipeline_value,
      ),
      helper: 'Total value of open opportunities',
    },
    {
      label: 'Forecast Revenue',
      value: formatCurrency(
        summary.forecast_value ?? opportunityMetrics.forecast_value,
      ),
      helper: 'Pipeline weighted by probability',
    },
    {
      label: 'Won Revenue',
      value: formatCurrency(
        summary.won_revenue ?? opportunityMetrics.won_revenue,
      ),
      helper: 'Revenue from won opportunities',
    },
    {
      label: 'Won Opportunities',
      value: summary.won_opportunities ?? opportunityMetrics.won_opportunities,
      helper: 'Successfully closed opportunities',
    },
    {
      label: 'Lost Opportunities',
      value:
        summary.lost_opportunities ?? opportunityMetrics.lost_opportunities,
      helper: 'Closed opportunities not won',
    },
  ];

  const pipelineHealthCards = [
    {
      label: 'Hot Leads',
      value: summary.hot_leads ?? 0,
      helper: 'High-intent leads',
    },
    {
      label: 'Conversion Rate',
      value: `${summary.conversion_rate ?? 0}%`,
      helper: 'Won leads compared with total leads',
    },
    {
      label: 'Discovery Calls Today',
      value: summary.discovery_calls_today ?? 0,
      helper: 'Scheduled discovery calls today',
    },
    {
      label: 'Won This Month',
      value: formatCurrency(summary.won_this_month ?? 0),
      helper: 'Revenue won during the current month',
    },
  ];

  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-cyan-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 overflow-hidden rounded-[2rem] border border-cyan-400/20 bg-slate-950 shadow-xl">
          <div className="relative grid min-h-[340px] gap-0 lg:grid-cols-[1fr_1.1fr]">
            <div className="absolute inset-0 opacity-40">
              <div className="h-full w-full bg-[radial-gradient(circle_at_72%_28%,rgba(34,211,238,0.35),transparent_34%),radial-gradient(circle_at_88%_72%,rgba(59,130,246,0.25),transparent_34%)]" />
            </div>

            <div className="relative z-10 flex flex-col justify-center px-6 py-10 sm:px-10">
              <div className="mb-6 flex items-center gap-3">
                <img
                  src="/logo.png"
                  alt="Victora Technology"
                  className="h-12 w-12 rounded-2xl bg-white/10 object-contain p-2"
                />

                <div>
                  <p className="text-lg font-bold tracking-wide text-white">
                    Victora Technology
                  </p>

                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-300">
                    Software • QA • DevOps
                  </p>
                </div>
              </div>

              <span className="w-fit rounded-full border border-cyan-400/40 bg-cyan-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-cyan-200">
                Executive Sales Workspace
              </span>

              <h1 className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-5xl">
                CRM Dashboard
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-6 text-slate-300 sm:text-base">
                Manage Technology Review leads, monitor discovery calls, track
                opportunities and forecast revenue from one workspace.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleViewAllLeads}
                  className="rounded-xl bg-cyan-400 px-5 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:bg-cyan-300"
                >
                  View All Leads
                </button>

                <button
                  type="button"
                  onClick={refreshDashboard}
                  disabled={isRefreshing}
                  className="rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/15 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isRefreshing ? 'Refreshing...' : 'Refresh Dashboard'}
                </button>
              </div>
            </div>

            <div className="relative z-10 hidden items-center justify-center p-10 lg:flex">
              <div className="relative flex h-64 w-64 items-center justify-center rounded-full border border-cyan-300/30 bg-cyan-400/10 shadow-[0_0_80px_rgba(34,211,238,0.25)]">
                <div className="absolute h-48 w-48 rounded-full border border-cyan-300/30" />
                <div className="absolute h-32 w-32 rounded-full border border-cyan-300/40" />

                <div className="text-5xl font-black tracking-tight text-cyan-200">
                  CRM
                </div>

                <div className="absolute -right-20 top-8 rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-xs font-semibold text-white backdrop-blur">
                  Lead Scoring
                </div>

                <div className="absolute -left-20 bottom-8 rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-xs font-semibold text-white backdrop-blur">
                  Pipeline Health
                </div>

                <div className="absolute -bottom-6 right-6 rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-xs font-semibold text-white backdrop-blur">
                  Live Forecasts
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-cyan-700">
              CRM Workspace
            </p>

            <p className="mt-1 text-sm text-slate-600">
              Monitor leads, discovery activity, opportunity movement and
              commercial performance.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="rounded-2xl border border-white/60 bg-white/70 px-5 py-4 shadow-sm backdrop-blur-xl">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Active View
              </p>

              <p className="mt-1 text-sm font-semibold text-slate-900">
                {activeFilter === 'all'
                  ? 'All Leads'
                  : `${formatValue(activeFilter)} Leads`}
              </p>
            </div>
          </div>
        </div>

        <QuickActions />

        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {executiveMetricCards.map((card) => (
            <div
              key={card.label}
              className="rounded-3xl border border-white/60 bg-white/80 p-5 shadow-sm backdrop-blur-xl transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                {card.label}
              </p>

              <p className="mt-3 text-3xl font-bold text-slate-950">
                {card.value}
              </p>

              <p className="mt-2 text-xs leading-5 text-slate-500">
                {card.helper}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-9">
          {metricCards.map((card) => {
            const isActive = activeFilter === card.filter;

            return (
              <button
                key={card.label}
                type="button"
                onClick={() => handleFilterChange(card.filter)}
                className={`rounded-2xl border bg-white/70 p-5 text-left shadow-sm backdrop-blur-xl transition hover:-translate-y-0.5 hover:shadow-md ${
                  isActive
                    ? 'border-cyan-400 ring-2 ring-cyan-400/20'
                    : 'border-white/60'
                }`}
              >
                <p className="text-sm font-medium text-slate-500">
                  {card.label}
                </p>

                <p className="mt-3 text-3xl font-bold text-slate-950">
                  {card.value ?? 0}
                </p>
              </button>
            );
          })}
        </div>

        <div className="mt-8 rounded-[2rem] border border-white/60 bg-white/70 p-5 shadow-sm backdrop-blur-xl sm:p-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-cyan-700">
                Opportunity Forecast
              </p>

              <h2 className="mt-2 text-xl font-bold text-slate-950">
                Revenue and Pipeline Metrics
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Live opportunity totals calculated from deal value, probability
                and current stage.
              </p>
            </div>

            <button
              type="button"
              onClick={fetchOpportunityMetrics}
              className="w-fit rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              Refresh Metrics
            </button>
          </div>

          {opportunityError && (
            <div className="mt-5 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-700">
              {opportunityError}
            </div>
          )}

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-7">
            {opportunityMetricCards.map((card) => (
              <div
                key={card.label}
                className="rounded-3xl border border-white/60 bg-white/80 p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  {card.label}
                </p>

                <p className="mt-3 break-words text-2xl font-bold text-slate-950">
                  {card.value}
                </p>

                <p className="mt-2 text-xs leading-5 text-slate-500">
                  {card.helper}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {pipelineHealthCards.map((card) => (
            <div
              key={card.label}
              className="rounded-3xl border border-white/60 bg-white/70 p-5 shadow-sm backdrop-blur-xl transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                {card.label}
              </p>

              <p className="mt-3 text-2xl font-bold text-slate-950">
                {card.value}
              </p>

              <p className="mt-2 text-xs text-slate-500">{card.helper}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-6 xl:grid-cols-2">
          <section className="rounded-[2rem] border border-white/60 bg-white/80 p-6 shadow-sm backdrop-blur-xl">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-cyan-700">
                  Discovery Calls
                </p>

                <h2 className="mt-2 text-xl font-bold text-slate-950">
                  Upcoming Discovery Activity
                </h2>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Review upcoming meetings or open the dedicated discovery
                  workspace to manage all calls.
                </p>
              </div>

              <span className="flex h-12 min-w-12 items-center justify-center rounded-2xl bg-cyan-50 px-3 text-lg font-black text-cyan-700">
                {upcomingDiscoveryCalls.length}
              </span>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Upcoming
                </p>

                <p className="mt-2 text-2xl font-black text-slate-950">
                  {upcomingDiscoveryCalls.length}
                </p>
              </div>

              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Today
                </p>

                <p className="mt-2 text-2xl font-black text-slate-950">
                  {summary.discovery_calls_today ?? 0}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href="/crm/discovery"
                className="inline-flex flex-1 items-center justify-center rounded-xl bg-slate-950 px-5 py-3 text-sm font-bold text-white transition hover:bg-slate-800"
              >
                View All Discovery Calls
              </a>

              <a
                href="/crm/book-discovery-call"
                className="inline-flex flex-1 items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
              >
                Schedule Call
              </a>
            </div>
          </section>

          <RecentOpportunities opportunities={recentOpportunities} />
        </div>

        <div className="mt-8">
          <RecentActivity activities={recentActivities} />
        </div>

        <div className="mt-8 rounded-[2rem] border border-white/60 bg-white/70 p-6 shadow-sm backdrop-blur-xl">
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-xl font-bold text-slate-950">
                Sales Pipeline
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Leads grouped by current sales stage.
              </p>
            </div>

            <p className="text-sm font-semibold text-slate-600">
              Total: {summary.total_leads ?? leads.length} leads
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {Object.entries(pipeline).map(([key, stage]) => {
              const style =
                stageStyles[key] ||
                'border-slate-200 bg-slate-50/80 text-slate-700';

              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => handleFilterChange(key)}
                  className={`rounded-3xl border p-5 text-left shadow-sm backdrop-blur-xl transition hover:-translate-y-0.5 hover:shadow-md ${
                    activeFilter === key
                      ? `${style} ring-2 ring-slate-400/20`
                      : style
                  }`}
                >
                  <p className="text-xs font-semibold uppercase tracking-wide opacity-80">
                    {stage.label}
                  </p>

                  <p className="mt-4 text-4xl font-bold">{stage.count}</p>

                  <p className="mt-2 text-sm opacity-80">
                    Lead
                    {stage.count === 1 ? '' : 's'}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        <div
          id="lead-pipeline"
          className="mt-8 scroll-mt-8 overflow-hidden rounded-3xl border border-white/60 bg-white/80 shadow-sm backdrop-blur-xl"
        >
          <div className="flex flex-col gap-4 border-b border-slate-200/70 p-5">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-lg font-bold text-slate-950">
                  Lead Pipeline
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  {filteredLeads.length} lead
                  {filteredLeads.length === 1 ? '' : 's'} found
                </p>
              </div>

              {isLoadingLeads && (
                <p className="text-sm font-medium text-cyan-700">
                  Updating leads...
                </p>
              )}
            </div>

            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              <input
                type="search"
                value={searchTerm}
                onChange={handleSearchChange}
                placeholder="Search name, email, company..."
                aria-label="Search leads by name, email or company"
                className="w-full rounded-lg border border-slate-300 bg-white/80 px-4 py-3 text-sm outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
              />

              <select
                value={activeFilter}
                onChange={(event) => handleFilterChange(event.target.value)}
                aria-label="Filter leads by status"
                className="rounded-lg border border-slate-300 bg-white/80 px-4 py-3 text-sm outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
              >
                <option value="all">All statuses</option>
                <option value="new">New</option>
                <option value="qualified">Qualified</option>
                <option value="discovery_scheduled">Discovery Scheduled</option>
                <option value="follow_up">Follow-up</option>
                <option value="proposal_pending">Proposal Pending</option>
                <option value="proposal_sent">Proposal Sent</option>
                <option value="won">Won</option>
                <option value="lost">Lost</option>
              </select>

              <select
                value={leadCategoryFilter}
                onChange={handleCategoryFilterChange}
                aria-label="Filter leads by category"
                className="rounded-lg border border-slate-300 bg-white/80 px-4 py-3 text-sm outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
              >
                <option value="all">All categories</option>

                {leadCategoryOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>

              <select
                value={leadTemperatureFilter}
                onChange={handleTemperatureFilterChange}
                aria-label="Filter leads by temperature"
                className="rounded-lg border border-slate-300 bg-white/80 px-4 py-3 text-sm outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
              >
                <option value="all">All temperatures</option>

                {leadTemperatureOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={handleViewAllLeads}
                className="w-fit text-sm font-semibold text-cyan-700 transition hover:text-cyan-900"
              >
                Clear all filters
              </button>

              <select
                value={sortOption}
                onChange={handleSortChange}
                aria-label="Sort leads"
                className="rounded-lg border border-slate-300 bg-white/80 px-4 py-3 text-sm outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
              >
                <option value="date_desc">Newest first</option>
                <option value="date_asc">Oldest first</option>
                <option value="score_desc">Highest score</option>
                <option value="score_asc">Lowest score</option>
              </select>
            </div>
          </div>

          {leadListError && (
            <div
              role="alert"
              className="border-b border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700"
            >
              {leadListError}

              <button
                type="button"
                onClick={() => setLeadRefreshKey((key) => key + 1)}
                className="ml-2 font-semibold underline"
              >
                Retry
              </button>
            </div>
          )}

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-50/80">
                <tr>
                  <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Lead
                  </th>

                  <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Company
                  </th>

                  <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Service
                  </th>

                  <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Score
                  </th>

                  <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Status
                  </th>

                  <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Created
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-200 bg-white/80">
                {currentLeads.map((lead) => (
                  <tr
                    key={lead.id}
                    onClick={() => {
                      window.location.href = `/crm/leads/${lead.id}`;
                    }}
                    className="cursor-pointer transition hover:bg-cyan-50/50"
                  >
                    <td className="px-5 py-4">
                      <p className="font-semibold text-slate-950">
                        {lead.name}
                      </p>

                      <p className="text-sm text-slate-500">{lead.email}</p>
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-700">
                      {lead.company || '—'}
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-700">
                      {formatValue(lead.service)}
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <span className="rounded-full bg-slate-950 px-3 py-1 text-xs font-semibold text-white">
                          {lead.lead_score}
                        </span>

                        <span className="text-xs text-slate-500">
                          {formatValue(lead.lead_category)}
                        </span>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <span className="rounded-full bg-cyan-50 px-3 py-1 text-xs font-semibold text-cyan-700">
                        {formatValue(lead.status)}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-500">
                      {new Date(lead.created_at).toLocaleDateString('en-GB')}
                    </td>
                  </tr>
                ))}

                {!isLoadingLeads &&
                  !leadListError &&
                  currentLeads.length === 0 && (
                    <tr>
                      <td
                        colSpan="6"
                        className="px-5 py-10 text-center text-sm text-slate-500"
                      >
                        No leads match the selected filters.
                      </td>
                    </tr>
                  )}

                {isLoadingLeads && currentLeads.length === 0 && (
                  <tr>
                    <td
                      colSpan="6"
                      className="px-5 py-10 text-center text-sm text-slate-500"
                    >
                      Loading leads...
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col gap-3 border-t border-slate-200/70 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-slate-500">
              Page {safeCurrentPage} of {totalPages}
            </p>

            <div className="flex gap-2">
              <button
                type="button"
                disabled={safeCurrentPage === 1 || isLoadingLeads}
                onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
                className="rounded-lg border border-slate-300 bg-white/80 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-50"
              >
                Previous
              </button>

              <button
                type="button"
                disabled={
                  safeCurrentPage === totalPages ||
                  isLoadingLeads ||
                  filteredLeads.length === 0
                }
                onClick={() =>
                  setCurrentPage((page) => Math.min(totalPages, page + 1))
                }
                className="rounded-lg border border-slate-300 bg-white/80 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-50"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
