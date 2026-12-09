import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Card } from '../components/common/Card';
import { DataTable, Column } from '../components/common/DataTable';
import { StatusBadge } from '../components/common/StatusBadge';
import { Button } from '../components/common/Button';
import { RecordRequest } from '../types';
import { Plus, Eye, Clock, Search } from 'lucide-react';

export const RequestsPage: React.FC = () => {
  const { requests, openNewRequestModal, openViewRequestModal } = useApp();
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filterTabs = ['All', 'New', 'Processing', 'Review Required', 'Completed'];

  const filteredRequests = requests.filter((req) => {
    const matchesTab = activeFilter === 'All' || req.status === activeFilter;
    const matchesSearch = 
      req.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      req.requester.toLowerCase().includes(searchQuery.toLowerCase()) ||
      req.topic.toLowerCase().includes(searchQuery.toLowerCase()) ||
      req.description.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesTab && matchesSearch;
  });

  const columns: Column<RecordRequest>[] = [
    {
      key: 'id',
      header: 'Request ID',
      render: (row) => (
        <span className="font-bold text-blue-700 hover:text-blue-900 font-mono text-xs">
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
      header: 'Description / Topic',
      render: (row) => (
        <div className="max-w-xs space-y-0.5">
          <p className="font-semibold text-slate-800 text-xs truncate" title={row.topic}>
            {row.topic}
          </p>
          <p className="text-[11px] text-slate-500 line-clamp-1 truncate" title={row.description}>
            {row.description}
          </p>
        </div>
      ),
    },
    {
      key: 'receivedDate',
      header: 'Received',
      render: (row) => <span className="text-xs text-slate-600">{row.receivedDate}</span>,
    },
    {
      key: 'deadline',
      header: 'Deadline',
      render: (row) => (
        <span className="text-xs font-semibold text-slate-800 flex items-center gap-1">
          <Clock className="w-3.5 h-3.5 text-amber-600" />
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
      key: 'priority',
      header: 'Priority',
      render: (row) => <StatusBadge status={row.priority} size="sm" />,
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
          Manage
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header with + New Request Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Public Records Requests</h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Track, process, and fulfill municipal FOIA request lifecycles.
          </p>
        </div>

        <Button
          variant="primary"
          size="md"
          icon={<Plus className="w-4 h-4" />}
          onClick={openNewRequestModal}
        >
          + New Request
        </Button>
      </div>

      {/* Filter Tabs & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 rounded-xl border border-slate-200/80 shadow-2xs">
        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
          {filterTabs.map((tab) => {
            const isActive = activeFilter === tab;
            const count = tab === 'All' ? requests.length : requests.filter(r => r.status === tab).length;
            return (
              <button
                key={tab}
                onClick={() => setActiveFilter(tab)}
                className={`
                  px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors flex items-center gap-1.5 select-none
                  ${isActive 
                    ? 'bg-blue-700 text-white shadow-2xs' 
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                  }
                `}
              >
                <span>{tab}</span>
                <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                  isActive ? 'bg-blue-900 text-blue-100' : 'bg-slate-200 text-slate-700'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search Bar */}
        <div className="relative w-full md:w-64">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search requester, topic, ID..."
            className="w-full text-xs pl-8 pr-3 py-2 rounded-lg border border-slate-300 bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
          />
        </div>
      </div>

      {/* Requests Data Table */}
      <Card>
        <DataTable
          columns={columns}
          data={filteredRequests}
          keyExtractor={(r) => r.id}
          onRowClick={(r) => openViewRequestModal(r)}
        />
      </Card>
    </div>
  );
};
