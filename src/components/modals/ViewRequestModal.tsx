import React from 'react';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';
import { useApp } from '../../context/AppContext';
import { StatusBadge } from '../common/StatusBadge';
import { Clock, User, Mail, Calendar, ArrowRight } from 'lucide-react';

export const ViewRequestModal: React.FC = () => {
  const { isViewRequestModalOpen, closeViewRequestModal, selectedRequest, updateRequestStatus, setActivePage } = useApp();

  if (!selectedRequest) return null;

  return (
    <Modal
      isOpen={isViewRequestModalOpen}
      onClose={closeViewRequestModal}
      title={`Request ${selectedRequest.id}`}
      subtitle={`Topic: ${selectedRequest.topic}`}
      maxWidth="2xl"
    >
      <div className="space-y-6">
        {/* Status bar */}
        <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-200">
          <div className="flex items-center gap-3">
            <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Status:</span>
            <StatusBadge status={selectedRequest.status} />
            <StatusBadge status={selectedRequest.priority} size="sm" />
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-600 font-medium">
            <Clock className="w-4 h-4 text-amber-600" />
            <span>Statutory Deadline: <strong className="text-slate-900">{selectedRequest.deadline}</strong></span>
          </div>
        </div>

        {/* Requester Info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-3.5 rounded-lg bg-white border border-slate-200 shadow-2xs space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
              <User className="w-3.5 h-3.5 text-blue-600" /> Requester Info
            </div>
            <p className="text-sm font-bold text-slate-900">{selectedRequest.requester}</p>
            <p className="text-xs text-slate-600 flex items-center gap-1">
              <Mail className="w-3 h-3 text-slate-400" /> {selectedRequest.email}
            </p>
          </div>

          <div className="p-3.5 rounded-lg bg-white border border-slate-200 shadow-2xs space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
              <Calendar className="w-3.5 h-3.5 text-blue-600" /> Processing Scope
            </div>
            <p className="text-xs text-slate-700">Received: <strong className="text-slate-900">{selectedRequest.receivedDate}</strong></p>
            <p className="text-xs text-slate-700">Department: <strong className="text-slate-900">{selectedRequest.department}</strong></p>
            <p className="text-xs text-slate-700">Assigned: <strong className="text-slate-900">{selectedRequest.assignedTo}</strong></p>
          </div>
        </div>

        {/* Description */}
        <div>
          <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
            Public Record Request Description
          </h4>
          <div className="p-4 bg-slate-50/80 rounded-xl border border-slate-200 text-xs text-slate-800 leading-relaxed font-sans">
            {selectedRequest.description}
          </div>
        </div>

        {/* Action workflow options */}
        <div className="pt-4 border-t border-slate-100 flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500 font-medium">Update Status:</span>
            <select
              value={selectedRequest.status}
              onChange={(e) => updateRequestStatus(selectedRequest.id, e.target.value as any)}
              className="text-xs font-semibold px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="New">New</option>
              <option value="Processing">Processing</option>
              <option value="Review Required">Review Required</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                closeViewRequestModal();
                setActivePage('responses');
              }}
              icon={<ArrowRight className="w-3.5 h-3.5" />}
            >
              Draft Response
            </Button>
            <Button variant="primary" size="sm" onClick={closeViewRequestModal}>
              Close Details
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
};
