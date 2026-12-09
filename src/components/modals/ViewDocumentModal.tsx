import React from 'react';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';
import { useApp } from '../../context/AppContext';
import { StatusBadge } from '../common/StatusBadge';
import { FileText, Download, Sparkles } from 'lucide-react';

export const ViewDocumentModal: React.FC = () => {
  const { isViewDocumentModalOpen, closeViewDocumentModal, selectedRecord, showToast, setActivePage } = useApp();

  if (!selectedRecord) return null;

  const handleDownload = () => {
    showToast(`Downloading file "${selectedRecord.document}"...`, 'info');
  };

  const handleRunScan = () => {
    showToast(`AI PII Audit completed for ${selectedRecord.document}. 1 item flagged.`, 'success');
    closeViewDocumentModal();
    setActivePage('redaction');
  };

  return (
    <Modal
      isOpen={isViewDocumentModalOpen}
      onClose={closeViewDocumentModal}
      title={selectedRecord.document}
      subtitle={`Document ID: ${selectedRecord.id} • Uploaded by ${selectedRecord.uploadedBy}`}
      maxWidth="2xl"
    >
      <div className="space-y-5">
        {/* Document Header Metadata Pill */}
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div>
            <span className="text-slate-400 block font-medium">Format / Type</span>
            <span className="font-bold text-slate-800">{selectedRecord.type} File</span>
          </div>
          <div>
            <span className="text-slate-400 block font-medium">File Size</span>
            <span className="font-bold text-slate-800">{selectedRecord.size}</span>
          </div>
          <div>
            <span className="text-slate-400 block font-medium">Category</span>
            <span className="font-bold text-slate-800">{selectedRecord.category}</span>
          </div>
          <div>
            <span className="text-slate-400 block font-medium">Status</span>
            <StatusBadge status={selectedRecord.status} size="sm" />
          </div>
        </div>

        {/* Document Visual Viewer Preview Box */}
        <div className="border border-slate-300 bg-slate-900 rounded-xl p-6 text-slate-100 min-h-[220px] flex flex-col justify-between font-mono text-xs relative overflow-hidden shadow-inner">
          <div className="flex items-center justify-between border-b border-slate-700/80 pb-3 text-slate-400">
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-blue-400" />
              <span className="text-slate-200 font-semibold">{selectedRecord.document}</span>
            </div>
            <span className="text-[10px] bg-slate-800 px-2 py-0.5 rounded border border-slate-700">
              CIVIC AI Indexed Record
            </span>
          </div>

          <div className="py-4 space-y-2 text-slate-300 font-sans leading-relaxed">
            <p className="font-bold text-white text-sm">MUNICIPAL PUBLIC RECORD AUDIT TRAIL</p>
            <p>Subject: Official records pertaining to municipal operations, public works contracts, and departmental line items.</p>
            <p className="text-slate-400 text-xs italic">
              "Pursuant to Local Open Government Provisions, this document has been scanned by CIVIC AI for non-disclosable PII, SSN, and privacy-protected content."
            </p>
            <div className="bg-slate-800/80 border border-slate-700 p-2.5 rounded text-[11px] text-indigo-300 flex items-center justify-between">
              <span>✦ AI Semantic Embeddings Vector: Clean • 98.4% OCR Clarity</span>
              <span className="text-[10px] text-slate-400">Sha256: 8f9a2b...</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-800">
            <span>Uploaded: {selectedRecord.uploadDate}</span>
            <span>Security: Official Government Record</span>
          </div>
        </div>

        {/* Tags */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs text-slate-500 font-medium">Tags:</span>
          {selectedRecord.tags.map((t, idx) => (
            <span key={idx} className="px-2.5 py-0.5 rounded-md bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700">
              #{t}
            </span>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="pt-4 border-t border-slate-100 flex items-center justify-between flex-wrap gap-2">
          <Button
            variant="outline"
            size="sm"
            icon={<Sparkles className="w-4 h-4 text-indigo-600" />}
            onClick={handleRunScan}
          >
            Run Redaction Scan
          </Button>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={closeViewDocumentModal}>
              Close
            </Button>
            <Button
              variant="primary"
              size="sm"
              icon={<Download className="w-4 h-4" />}
              onClick={handleDownload}
            >
              Download Original
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
};
