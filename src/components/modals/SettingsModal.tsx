import React, { useState } from 'react';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';
import { useApp } from '../../context/AppContext';
import { Cpu, Check } from 'lucide-react';

export const SettingsModal: React.FC = () => {
  const { isSettingsModalOpen, closeSettingsModal, showToast } = useApp();

  const [agencyName, setAgencyName] = useState('City of Metroville — Office of the City Clerk');
  const [statutoryDays, setStatutoryDays] = useState('15');
  const [sensitivityThreshold, setSensitivityThreshold] = useState('90');
  const [autoScanUploads, setAutoScanUploads] = useState(true);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('Government platform settings updated successfully.', 'success');
    closeSettingsModal();
  };

  return (
    <Modal
      isOpen={isSettingsModalOpen}
      onClose={closeSettingsModal}
      title="Platform & Compliance Settings"
      subtitle="Configure local government parameters, FOIA deadline rules, and AI sensitivity"
      maxWidth="xl"
    >
      <form onSubmit={handleSave} className="space-y-5 text-xs text-slate-700">
        <div>
          <label className="block font-semibold text-slate-800 uppercase tracking-wider mb-1">
            Government Jurisdiction / Agency Name
          </label>
          <input
            type="text"
            value={agencyName}
            onChange={(e) => setAgencyName(e.target.value)}
            className="w-full text-sm px-3.5 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-semibold text-slate-800 uppercase tracking-wider mb-1">
              FOIA Statutory Response Deadline (Days)
            </label>
            <input
              type="number"
              value={statutoryDays}
              onChange={(e) => setStatutoryDays(e.target.value)}
              className="w-full text-sm px-3.5 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-800 uppercase tracking-wider mb-1">
              AI Redaction Confidence Threshold (%)
            </label>
            <input
              type="number"
              value={sensitivityThreshold}
              onChange={(e) => setSensitivityThreshold(e.target.value)}
              className="w-full text-sm px-3.5 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
          <h4 className="font-bold text-slate-900 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
            <Cpu className="w-4 h-4 text-blue-600" /> Automated AI Workflows
          </h4>

          <label className="flex items-center justify-between cursor-pointer">
            <div>
              <p className="font-semibold text-slate-800">Auto-scan uploads for PII</p>
              <p className="text-[11px] text-slate-500">Run background detection for SSN, emails, and phone numbers immediately upon upload.</p>
            </div>
            <input
              type="checkbox"
              checked={autoScanUploads}
              onChange={(e) => setAutoScanUploads(e.target.checked)}
              className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
            />
          </label>
        </div>

        <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-3">
          <Button variant="outline" type="button" onClick={closeSettingsModal}>
            Cancel
          </Button>
          <Button variant="primary" type="submit" icon={<Check className="w-4 h-4" />}>
            Save Preferences
          </Button>
        </div>
      </form>
    </Modal>
  );
};
