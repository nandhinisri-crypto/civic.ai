import React from 'react';
import { useApp } from '../context/AppContext';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { StatusBadge } from '../components/common/StatusBadge';
import { 
  Check, 
  Eye, 
  FileText, 
  Sparkles, 
  AlertTriangle,
  Lock,
  UserCheck
} from 'lucide-react';

export const RedactionReviewPage: React.FC = () => {
  const { redactions, updateRedactionStatus, openViewDocumentModal, records } = useApp();

  const pendingItems = redactions.filter(r => r.status === 'Pending');
  const processedItems = redactions.filter(r => r.status !== 'Pending');

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <div className="flex items-center gap-2">
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Redaction Review</h2>
          <span className="px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 font-bold text-xs border border-rose-200">
            {pendingItems.length} Pending Actions
          </span>
        </div>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Review potentially sensitive information identified by CIVIC AI before records are released.
        </p>
      </div>

      {/* Mandatory Human Review Disclaimer Box */}
      <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl text-amber-900 flex items-start gap-3 shadow-2xs">
        <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div className="text-xs space-y-0.5">
          <p className="font-bold">Human Authorization Safeguard Active</p>
          <p className="text-amber-800">
            AI confidence scores highlight potential PII (Personally Identifiable Information). An authorized government clerk must explicitly click <strong className="text-slate-900 font-bold">Approve Redaction</strong> or <strong className="text-slate-900 font-bold">Keep Information</strong> before record release.
          </p>
        </div>
      </div>

      {/* PII Review Cards */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
          Flagged PII Detection Items ({pendingItems.length})
        </h3>

        {pendingItems.length === 0 ? (
          <Card className="text-center py-12 text-slate-500">
            <UserCheck className="w-10 h-10 text-emerald-600 mx-auto mb-2" />
            <p className="text-base font-bold text-slate-800">All PII Redactions Approved!</p>
            <p className="text-xs text-slate-500 mt-1">No pending sensitive items remaining for review.</p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pendingItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl border border-slate-200/90 shadow-card hover:shadow-card-hover transition-all p-5 flex flex-col justify-between space-y-4 relative overflow-hidden"
              >
                {/* Confidence accent bar */}
                <div 
                  className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-rose-500 via-amber-500 to-indigo-500" 
                />

                <div className="space-y-3">
                  {/* Top Bar: PII Type & Confidence Score Badge */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="p-2 rounded-lg bg-rose-50 text-rose-700 border border-rose-100 font-bold text-xs">
                        <Lock className="w-4 h-4" />
                      </span>
                      <div>
                        <h4 className="font-bold text-slate-900 text-sm">{item.piiType}</h4>
                        <p className="text-[11px] text-slate-400 font-mono">{item.location}</p>
                      </div>
                    </div>

                    <span className="px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-800 font-extrabold text-xs border border-indigo-200 flex items-center gap-1 shadow-2xs">
                      <Sparkles className="w-3 h-3 text-indigo-600" />
                      {item.confidence}% confidence
                    </span>
                  </div>

                  {/* Document & Request context */}
                  <div className="text-xs bg-slate-50 p-2.5 rounded-lg border border-slate-200 flex items-center justify-between">
                    <span className="font-semibold text-slate-700 truncate max-w-[200px]" title={item.documentName}>
                      📄 {item.documentName}
                    </span>
                    <span className="font-mono text-blue-700 font-bold text-[11px]">
                      {item.requestId}
                    </span>
                  </div>

                  {/* Snippet box */}
                  <div className="text-xs bg-slate-900 text-slate-100 p-3 rounded-lg font-mono leading-relaxed relative">
                    <p className="text-[10px] text-slate-400 font-sans uppercase mb-1 font-semibold">
                      Detected Snippet Highlight:
                    </p>
                    <p className="text-slate-200 text-xs">
                      {item.snippet.replace(item.originalValue, `[█████████ ${item.originalValue}]`)}
                    </p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 flex-wrap">
                  <Button
                    variant="ghost"
                    size="sm"
                    icon={<Eye className="w-3.5 h-3.5" />}
                    onClick={() => {
                      const matchedDoc = records.find(r => r.document === item.documentName) || records[0];
                      openViewDocumentModal(matchedDoc);
                    }}
                  >
                    Review Document
                  </Button>

                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => updateRedactionStatus(item.id, 'Kept')}
                      className="text-slate-700 hover:bg-slate-100"
                    >
                      Keep Info
                    </Button>

                    <Button
                      variant="danger"
                      size="sm"
                      icon={<Check className="w-3.5 h-3.5" />}
                      onClick={() => updateRedactionStatus(item.id, 'Approved')}
                    >
                      Approve Redaction
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* History of Decisions */}
      {processedItems.length > 0 && (
        <Card title="Resolved Redaction Audit Log">
          <div className="divide-y divide-slate-100 text-xs">
            {processedItems.map((item) => (
              <div key={item.id} className="py-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <FileText className="w-4 h-4 text-slate-400" />
                  <div>
                    <span className="font-bold text-slate-900">{item.piiType}</span>
                    <span className="text-slate-400 mx-2">•</span>
                    <span className="text-slate-600">{item.documentName} ({item.requestId})</span>
                  </div>
                </div>
                <StatusBadge status={item.status} size="sm" />
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
};
