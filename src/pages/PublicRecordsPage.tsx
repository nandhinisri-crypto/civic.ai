import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { UploadArea } from '../components/common/UploadArea';
import { Card } from '../components/common/Card';
import { DataTable, Column } from '../components/common/DataTable';
import { StatusBadge } from '../components/common/StatusBadge';
import { Button } from '../components/common/Button';
import { PublicRecord } from '../types';
import { Eye, Download, Search, Filter } from 'lucide-react';

export const PublicRecordsPage: React.FC = () => {
  const { records, openViewDocumentModal, showToast } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const filteredRecords = records.filter((rec) => {
    const matchesSearch = 
      rec.document.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rec.uploadedBy.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rec.category.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = selectedCategory === 'All' || rec.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const columns: Column<PublicRecord>[] = [
    {
      key: 'document',
      header: 'Document',
      render: (row) => (
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center font-bold text-xs border border-blue-100 shrink-0">
            {row.type}
          </div>
          <div>
            <p className="font-semibold text-slate-900 text-xs hover:text-blue-700 transition-colors">
              {row.document}
            </p>
            <p className="text-[11px] text-slate-400">
              Size: {row.size} • Category: {row.category}
            </p>
          </div>
        </div>
      ),
    },
    {
      key: 'type',
      header: 'Type',
      render: (row) => (
        <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-slate-100 text-slate-700 border border-slate-200">
          {row.type}
        </span>
      ),
    },
    {
      key: 'uploadedBy',
      header: 'Uploaded By',
      render: (row) => (
        <span className="text-xs text-slate-700 font-medium">{row.uploadedBy}</span>
      ),
    },
    {
      key: 'uploadDate',
      header: 'Upload Date',
      render: (row) => (
        <span className="text-xs text-slate-500">{row.uploadDate}</span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (row) => <StatusBadge status={row.status} size="sm" />,
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (row) => (
        <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
          <Button
            variant="ghost"
            size="sm"
            icon={<Eye className="w-3.5 h-3.5 text-slate-600" />}
            onClick={() => openViewDocumentModal(row)}
          >
            View
          </Button>

          <Button
            variant="ghost"
            size="sm"
            icon={<Download className="w-3.5 h-3.5 text-slate-600" />}
            onClick={() => showToast(`Downloading ${row.document}...`, 'info')}
          >
            Download
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Public Records</h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Upload, organize, and manage government records.
        </p>
      </div>

      {/* Upload Area Component */}
      <UploadArea />

      {/* Records Listing Table */}
      <Card
        title="Municipal Document Repository"
        subtitle={`Showing ${filteredRecords.length} of ${records.length} indexed records`}
        action={
          <div className="flex items-center gap-3 flex-wrap">
            {/* Search filter */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5 pointer-events-none" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Filter documents..."
                className="text-xs pl-8 pr-3 py-1.5 rounded-lg border border-slate-300 bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
              />
            </div>

            {/* Category filter dropdown */}
            <div className="flex items-center gap-1.5 text-xs text-slate-600">
              <Filter className="w-3.5 h-3.5 text-slate-400" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="text-xs bg-white font-semibold text-slate-800 border border-slate-300 rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="All">All Categories</option>
                <option value="Infrastructure">Infrastructure</option>
                <option value="Governance">Governance</option>
                <option value="Procurement">Procurement</option>
                <option value="Finance">Finance</option>
                <option value="Public Works">Public Works</option>
                <option value="Zoning">Zoning</option>
              </select>
            </div>
          </div>
        }
      >
        <DataTable
          columns={columns}
          data={filteredRecords}
          keyExtractor={(r) => r.id}
          onRowClick={(r) => openViewDocumentModal(r)}
        />
      </Card>
    </div>
  );
};
