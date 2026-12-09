import React from 'react';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';
import { useApp } from '../../context/AppContext';
import { LogOut } from 'lucide-react';

export const UserProfileModal: React.FC = () => {
  const { isProfileModalOpen, closeProfileModal, logout } = useApp();

  return (
    <Modal
      isOpen={isProfileModalOpen}
      onClose={closeProfileModal}
      title="User Profile & Credentials"
      subtitle="Authenticated Municipal Account Information"
      maxWidth="md"
    >
      <div className="space-y-4 text-xs text-slate-700">
        <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl border border-slate-200">
          <div className="w-14 h-14 rounded-full bg-blue-700 text-white flex items-center justify-center font-bold text-xl shadow-md border-2 border-blue-900">
            CC
          </div>
          <div>
            <h4 className="text-base font-bold text-slate-900">City Clerk</h4>
            <p className="text-xs text-slate-500 font-medium">Head of Records & Municipal Freedom Information</p>
            <span className="inline-block mt-1 px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-bold">
              Role: Municipal Administrator (Full Rights)
            </span>
          </div>
        </div>

        <div className="space-y-2 border-t border-slate-100 pt-3">
          <div className="flex items-center justify-between py-1.5 border-b border-slate-100">
            <span className="text-slate-500 font-medium">Email Address:</span>
            <span className="font-semibold text-slate-900">clerk@city-government.gov</span>
          </div>
          <div className="flex items-center justify-between py-1.5 border-b border-slate-100">
            <span className="text-slate-500 font-medium">Department:</span>
            <span className="font-semibold text-slate-900">Office of the Municipal Clerk</span>
          </div>
          <div className="flex items-center justify-between py-1.5 border-b border-slate-100">
            <span className="text-slate-500 font-medium">Authentication standard:</span>
            <span className="font-semibold text-slate-900">2FA Govt PIV / CAC Token</span>
          </div>
          <div className="flex items-center justify-between py-1.5">
            <span className="text-slate-500 font-medium">Last Login:</span>
            <span className="font-semibold text-slate-900">Today at 08:30 AM (256-bit TLS)</span>
          </div>
        </div>

        <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
          <Button
            variant="danger"
            size="sm"
            icon={<LogOut className="w-4 h-4" />}
            onClick={() => {
              closeProfileModal();
              logout();
            }}
          >
            Sign Out
          </Button>

          <Button variant="primary" size="sm" onClick={closeProfileModal}>
            Done
          </Button>
        </div>
      </div>
    </Modal>
  );
};
