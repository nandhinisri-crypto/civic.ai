import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { StatusBadge } from '../components/common/StatusBadge';
import { 
  Sparkles, 
  Edit3, 
  AlertCircle, 
  Send, 
  Download,
  Copy,
  Check
} from 'lucide-react';

export const ResponseLettersPage: React.FC = () => {
  const { drafts, updateDraftContent, showToast } = useApp();
  const activeDraft = drafts[0];

  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState(activeDraft?.draftContent || '');
  const [copied, setCopied] = useState(false);

  const handleGenerateDraft = () => {
    showToast('CIVIC AI regenerated formal response letter based on FOIA §7 guidelines.', 'success');
  };

  const handleSaveEdit = () => {
    if (activeDraft) {
      updateDraftContent(activeDraft.id, editedText);
    }
    setIsEditing(false);
  };

  const handleCopyText = () => {
    navigator.clipboard.writeText(editedText);
    setCopied(true);
    showToast('Response letter copied to clipboard.', 'info');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Response Letters</h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Generate and manage draft responses to public records requests.
        </p>
      </div>

      {/* mandatory review banner */}
      <div className="p-4 bg-indigo-50 border border-indigo-200 rounded-xl text-indigo-900 flex items-start gap-3 shadow-2xs">
        <Sparkles className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
        <div className="text-xs space-y-0.5">
          <p className="font-bold">Official Approval Required</p>
          <p className="text-indigo-800">
            AI-generated responses must be reviewed and approved by authorized staff before release.
          </p>
        </div>
      </div>

      {/* Active Response Draft Card */}
      {activeDraft && (
        <Card
          title={
            <div className="flex items-center gap-3">
              <span className="font-mono text-sm font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-lg border border-blue-200">
                Request ID: {activeDraft.requestId}
              </span>
              <StatusBadge status={activeDraft.status} />
              <span className="text-xs text-slate-400">Updated {activeDraft.lastUpdated}</span>
            </div>
          }
          action={
            <div className="flex items-center gap-2 flex-wrap">
              <Button
                variant="outline"
                size="sm"
                icon={<Sparkles className="w-4 h-4 text-indigo-600" />}
                onClick={handleGenerateDraft}
              >
                Generate Draft
              </Button>

              <Button
                variant="secondary"
                size="sm"
                icon={<Edit3 className="w-4 h-4" />}
                onClick={() => setIsEditing(!isEditing)}
              >
                {isEditing ? 'Cancel Edit' : 'Edit Response'}
              </Button>

              <Button
                variant="outline"
                size="sm"
                icon={copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                onClick={handleCopyText}
              >
                {copied ? 'Copied' : 'Copy'}
              </Button>
            </div>
          }
        >
          <div className="space-y-4">
            {/* Requester Summary metadata */}
            <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div>
                <span className="text-slate-400 block font-medium">Requester</span>
                <span className="font-bold text-slate-900">{activeDraft.requesterName}</span>
              </div>
              <div>
                <span className="text-slate-400 block font-medium">Topic</span>
                <span className="font-bold text-slate-900 truncate block">{activeDraft.topic}</span>
              </div>
              <div>
                <span className="text-slate-400 block font-medium">Attached Records</span>
                <span className="font-bold text-slate-900">{activeDraft.attachedRecords.join(', ')}</span>
              </div>
            </div>

            {/* Letter Editor / Previewer */}
            {isEditing ? (
              <div className="space-y-3">
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">
                  Edit Municipal Response Text
                </label>
                <textarea
                  rows={12}
                  value={editedText}
                  onChange={(e) => setEditedText(e.target.value)}
                  className="w-full text-xs font-mono p-4 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-600 leading-relaxed bg-white"
                />
                <div className="flex justify-end gap-2">
                  <Button variant="outline" size="sm" onClick={() => setIsEditing(false)}>
                    Cancel
                  </Button>
                  <Button variant="primary" size="sm" onClick={handleSaveEdit}>
                    Save Draft Changes
                  </Button>
                </div>
              </div>
            ) : (
              <div className="bg-slate-900 text-slate-100 p-6 rounded-xl border border-slate-800 shadow-inner font-mono text-xs leading-relaxed whitespace-pre-line relative">
                <div className="absolute top-3 right-3 text-[10px] text-slate-400 bg-slate-800 px-2 py-0.5 rounded border border-slate-700">
                  CIVIC AI Response Document #RSP-801
                </div>
                {editedText}
              </div>
            )}

            {/* Statutory Exemption Citation Note */}
            {activeDraft.exemptionNotes && (
              <div className="p-3 bg-amber-50/70 border border-amber-200 rounded-lg text-xs text-amber-900 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span><strong className="font-bold">Legal Citation Note:</strong> {activeDraft.exemptionNotes}</span>
              </div>
            )}

            {/* Final Release Workflow Action */}
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs text-slate-500">
                Ready for municipal seal & clerk release
              </span>

              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  icon={<Download className="w-4 h-4" />}
                  onClick={() => showToast('Exporting response PDF...', 'info')}
                >
                  Export PDF
                </Button>

                <Button
                  variant="success"
                  size="sm"
                  icon={<Send className="w-4 h-4" />}
                  onClick={() => showToast('Response letter authorized and released to John Carter.', 'success')}
                >
                  Approve & Release Records
                </Button>
              </div>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
};
