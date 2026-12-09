import React from 'react';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';
import { useApp } from '../../context/AppContext';
import { ShieldCheck } from 'lucide-react';

export const HelpModal: React.FC = () => {
  const { isHelpModalOpen, closeHelpModal } = useApp();

  return (
    <Modal
      isOpen={isHelpModalOpen}
      onClose={closeHelpModal}
      title="Help & Legal Compliance Guide"
      subtitle="Operational guidelines for public record clerks and municipal staff"
      maxWidth="xl"
    >
      <div className="space-y-4 text-xs text-slate-700 leading-relaxed">
        <div className="p-4 bg-blue-50/80 rounded-xl border border-blue-200 text-blue-900 space-y-1">
          <h4 className="font-bold text-sm flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-blue-700" /> Human-in-the-Loop Safeguard Notice
          </h4>
          <p className="text-xs">
            CIVIC AI provides automated assistance for PII detection, document classification, and draft responses. All AI outputs must be reviewed and authorized by an official City Clerk before release to the public.
          </p>
        </div>

        <div className="space-y-3">
          <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider">
            Quick Reference Guide:
          </h4>

          <div className="p-3 bg-white border border-slate-200 rounded-lg flex items-start gap-3">
            <div className="p-2 rounded bg-slate-100 font-bold text-blue-700">1</div>
            <div>
              <p className="font-semibold text-slate-900">Receiving & Logging Requests</p>
              <p className="text-slate-500">Log incoming requests under the Requests tab. CIVIC AI automatically calculates statutory deadlines based on municipal guidelines.</p>
            </div>
          </div>

          <div className="p-3 bg-white border border-slate-200 rounded-lg flex items-start gap-3">
            <div className="p-2 rounded bg-slate-100 font-bold text-blue-700">2</div>
            <div>
              <p className="font-semibold text-slate-900">AI Redaction & Privacy Review</p>
              <p className="text-slate-500">Check Redaction Review to examine items identified by AI. Click "Approve Redaction" to black out sensitive data prior to release.</p>
            </div>
          </div>

          <div className="p-3 bg-white border border-slate-200 rounded-lg flex items-start gap-3">
            <div className="p-2 rounded bg-slate-100 font-bold text-blue-700">3</div>
            <div>
              <p className="font-semibold text-slate-900">Drafting Response Letters</p>
              <p className="text-slate-500">Generate standardized response letters with legal exemption citations under Response Letters.</p>
            </div>
          </div>
        </div>

        <div className="pt-3 border-t border-slate-100 flex justify-end">
          <Button variant="primary" onClick={closeHelpModal}>
            Understood
          </Button>
        </div>
      </div>
    </Modal>
  );
};
