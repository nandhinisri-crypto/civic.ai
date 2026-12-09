import React from 'react';
import { useApp } from '../context/AppContext';
import { StatCard } from '../components/common/StatCard';
import { Card } from '../components/common/Card';
import { DataTable, Column } from '../components/common/DataTable';
import { StatusBadge } from '../components/common/StatusBadge';
import { Button } from '../components/common/Button';
import { RecordRequest } from '../types';
import { 
  FolderArchive, 
  FileText, 
  ShieldAlert, 
  Clock, 
  Plus, 
  Upload, 
  Sparkles, 
  Eye, 
  ArrowUpRight,
  AlertCircle
} from 'lucide-react';

export const DashboardPage: React.FC = () => {
  const { 
    requests, 
    openNewRequestModal, 
    openViewRequestModal, 
    setActivePage 
  } = useApp();

  // Metrics matching user prompt specifications
  const totalRecordsCount = 1248;
  const activeRequestsCount = 32;
  const pendingReviewCount = 8;
  const upcomingDeadlinesCount = 5;

  // Request Breakdown calculation
  const statusCounts = {
    New: requests.filter(r => r.status === 'New').length + 6,
    Processing: requests.filter(r => r.status === 'Processing').length + 12,
    UnderReview: requests.filter(r => r.status === 'Review Required').length + 5,
    Completed: requests.filter(r => r.status === 'Completed').length + 9,
  };
  const totalBreakdown = statusCounts.New + statusCounts.Processing + statusCounts.UnderReview + statusCounts.Completed;

  const getPercentage = (count: number) => Math.round((count / totalBreakdown) * 100);

  const columns: Column<RecordRequest>[] = [
    {
      key: 'id',
      header: 'Request ID',
      render: (row) => (
        <span className="font-bold text-blue-700 hover:text-blue-900 flex items-center gap-1 font-mono text-xs">
          {row.id}
        </span>
      ),
    },
    {
      key: 'requester',
      header: 'Requester',
      render: (row) => (
        <div>
          <p className="font-semibold text-slate-900 text-xs">{row.requester}</p>
          <p className="text-[11px] text-slate-400">{row.email}</p>
        </div>
      ),
    },
    {
      key: 'topic',
      header: 'Request Topic',
      render: (row) => (
        <p className="font-medium text-slate-800 text-xs truncate max-w-xs" title={row.topic}>
          {row.topic}
        </p>
      ),
    },
    {
      key: 'receivedDate',
      header: 'Received Date',
      render: (row) => <span className="text-xs text-slate-600">{row.receivedDate}</span>,
    },
    {
      key: 'deadline',
      header: 'Deadline',
      render: (row) => (
        <span className="text-xs font-semibold text-slate-700 flex items-center gap-1">
          <Clock className="w-3 h-3 text-amber-600" />
          {row.deadline}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (row) => <StatusBadge status={row.status} size="sm" />,
    },
    {
      key: 'actions',
      header: 'Action',
      render: (row) => (
        <Button
          variant="ghost"
          size="sm"
          icon={<Eye className="w-3.5 h-3.5" />}
          onClick={(e) => {
            e.stopPropagation();
            openViewRequestModal(row);
          }}
        >
          View Details
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-card">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
            Good morning, City Clerk
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Monitor public records, requests, deadlines, and AI-assisted reviews.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <Button
            variant="outline"
            size="md"
            icon={<Upload className="w-4 h-4 text-slate-600" />}
            onClick={() => setActivePage('records')}
          >
            Upload Document
          </Button>

          <Button
            variant="primary"
            size="md"
            icon={<Plus className="w-4 h-4" />}
            onClick={openNewRequestModal}
          >
            + New Request
          </Button>
        </div>
      </div>

      {/* 4 Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Records"
          value={totalRecordsCount.toLocaleString()}
          icon={<FolderArchive className="w-6 h-6" />}
          highlightColor="blue"
          trend={{ value: '+14%', isPositive: true, label: 'vs last month' }}
          onClick={() => setActivePage('records')}
        />

        <StatCard
          title="Active Requests"
          value={activeRequestsCount}
          icon={<FileText className="w-6 h-6" />}
          highlightColor="indigo"
          trend={{ value: '3 urgent', isPositive: false, label: 'high priority' }}
          onClick={() => setActivePage('requests')}
        />

        <StatCard
          title="Pending Review"
          value={pendingReviewCount}
          icon={<ShieldAlert className="w-6 h-6" />}
          highlightColor="rose"
          trend={{ value: '4 PII items', isPositive: false, label: 'confidence > 90%' }}
          onClick={() => setActivePage('redaction')}
        />

        <StatCard
          title="Upcoming Deadlines"
          value={upcomingDeadlinesCount}
          icon={<Clock className="w-6 h-6" />}
          highlightColor="amber"
          trend={{ value: '2 due in 48h', isPositive: false, label: 'FOIA timeline' }}
          onClick={() => setActivePage('requests')}
        />
      </div>

      {/* Middle Grid: Request Overview Progress & Quick AI Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Request Overview Status Card */}
        <Card
          title="Request Overview"
          subtitle="Real-time distribution of active FOIA cases"
          className="lg:col-span-2"
          action={
            <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full border border-slate-200">
              Total Active: {totalBreakdown}
            </span>
          }
        >
          <div className="space-y-4">
            {/* Visual Multi-Segment Progress Bar */}
            <div className="h-3.5 w-full bg-slate-100 rounded-full overflow-hidden flex shadow-inner">
              <div 
                style={{ width: `${getPercentage(statusCounts.New)}%` }} 
                className="bg-blue-500 transition-all duration-500" 
                title={`New: ${statusCounts.New}`}
              />
              <div 
                style={{ width: `${getPercentage(statusCounts.Processing)}%` }} 
                className="bg-amber-500 transition-all duration-500" 
                title={`Processing: ${statusCounts.Processing}`}
              />
              <div 
                style={{ width: `${getPercentage(statusCounts.UnderReview)}%` }} 
                className="bg-rose-500 transition-all duration-500" 
                title={`Under Review: ${statusCounts.UnderReview}`}
              />
              <div 
                style={{ width: `${getPercentage(statusCounts.Completed)}%` }} 
                className="bg-emerald-500 transition-all duration-500" 
                title={`Completed: ${statusCounts.Completed}`}
              />
            </div>

            {/* Status Breakdown Legend & Counts */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-semibold text-slate-700 flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-blue-500" /> New
                  </span>
                  <span className="font-bold text-slate-900">{statusCounts.New}</span>
                </div>
                <div className="text-[11px] text-slate-500">{getPercentage(statusCounts.New)}% of total</div>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-semibold text-slate-700 flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500" /> Processing
                  </span>
                  <span className="font-bold text-slate-900">{statusCounts.Processing}</span>
                </div>
                <div className="text-[11px] text-slate-500">{getPercentage(statusCounts.Processing)}% of total</div>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-semibold text-slate-700 flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500" /> Under Review
                  </span>
                  <span className="font-bold text-slate-900">{statusCounts.UnderReview}</span>
                </div>
                <div className="text-[11px] text-slate-500">{getPercentage(statusCounts.UnderReview)}% of total</div>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-semibold text-slate-700 flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Completed
                  </span>
                  <span className="font-bold text-slate-900">{statusCounts.Completed}</span>
                </div>
                <div className="text-[11px] text-slate-500">{getPercentage(statusCounts.Completed)}% of total</div>
              </div>
            </div>
          </div>
        </Card>

        {/* AI Quick Audit Assistant Card */}
        <Card
          title={
            <div className="flex items-center gap-2 text-indigo-900">
              <Sparkles className="w-5 h-5 text-indigo-600" />
              <span>CIVIC AI Assistant</span>
            </div>
          }
          subtitle="AI-driven workflow tasks requiring human clerk action"
          className="bg-gradient-to-b from-indigo-50/50 to-white border-indigo-100"
        >
          <div className="space-y-3 text-xs">
            <div 
              onClick={() => setActivePage('redaction')}
              className="p-3 bg-white rounded-xl border border-indigo-200 shadow-2xs hover:border-indigo-400 transition-colors cursor-pointer flex items-center justify-between"
            >
              <div className="space-y-0.5">
                <p className="font-bold text-slate-900 flex items-center gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5 text-rose-600" /> 4 Sensitive PII Flags
                </p>
                <p className="text-slate-500 text-[11px]">Unreviewed emails & phone numbers in REQ-1024</p>
              </div>
              <ArrowUpRight className="w-4 h-4 text-indigo-600" />
            </div>

            <div 
              onClick={() => setActivePage('responses')}
              className="p-3 bg-white rounded-xl border border-indigo-200 shadow-2xs hover:border-indigo-400 transition-colors cursor-pointer flex items-center justify-between"
            >
              <div className="space-y-0.5">
                <p className="font-bold text-slate-900">1 Response Letter Draft Ready</p>
                <p className="text-slate-500 text-[11px]">REQ-1024 ready for clerk signature</p>
              </div>
              <ArrowUpRight className="w-4 h-4 text-indigo-600" />
            </div>

            <div 
              onClick={() => setActivePage('ai-search')}
              className="p-3 bg-white rounded-xl border border-indigo-200 shadow-2xs hover:border-indigo-400 transition-colors cursor-pointer flex items-center justify-between"
            >
              <div className="space-y-0.5">
                <p className="font-bold text-slate-900">Natural Language AI Search</p>
                <p className="text-slate-500 text-[11px]">Query 1,248 indexed municipal archives</p>
              </div>
              <ArrowUpRight className="w-4 h-4 text-indigo-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* Recent Requests Section */}
      <Card
        title="Recent Requests"
        subtitle="Latest incoming public records requests and compliance deadlines"
        action={
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setActivePage('requests')}
            icon={<ArrowUpRight className="w-4 h-4" />}
            iconPosition="right"
          >
            View All Requests
          </Button>
        }
      >
        <DataTable
          columns={columns}
          data={requests}
          keyExtractor={(r) => r.id}
          onRowClick={(r) => openViewRequestModal(r)}
        />
      </Card>
    </div>
  );
};
