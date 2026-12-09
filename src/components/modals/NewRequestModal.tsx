import React, { useState } from 'react';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';
import { useApp } from '../../context/AppContext';
import { RequestPriority } from '../../types';
import { Send } from 'lucide-react';

export const NewRequestModal: React.FC = () => {
  const { isNewRequestModalOpen, closeNewRequestModal, addRequest } = useApp();

  const [requester, setRequester] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('');
  const [description, setDescription] = useState('');
  const [department, setDepartment] = useState('Public Works');
  const [priority, setPriority] = useState<RequestPriority>('Medium');
  const [assignedTo, setAssignedTo] = useState('City Clerk');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!requester || !topic) return;

    addRequest({
      requester,
      email: email || 'requester@public.org',
      topic,
      description,
      priority,
      department,
      assignedTo,
    });

    // Reset form
    setRequester('');
    setEmail('');
    setTopic('');
    setDescription('');
    closeNewRequestModal();
  };

  return (
    <Modal
      isOpen={isNewRequestModalOpen}
      onClose={closeNewRequestModal}
      title="Log New Public Records Request"
      subtitle="Record incoming citizen or media FOIA / Public Records Request"
      maxWidth="xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
              Requester Name *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. John Carter"
              value={requester}
              onChange={(e) => setRequester(e.target.value)}
              className="w-full text-sm px-3.5 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-600"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
              Requester Email
            </label>
            <input
              type="email"
              placeholder="e.g. j.carter@journalism.org"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full text-sm px-3.5 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-600"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
            Request Topic / Short Title *
          </label>
          <input
            type="text"
            required
            placeholder="e.g. 2025 Road Construction Contracts & Invoices"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="w-full text-sm px-3.5 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-600"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
            Detailed Scope & Description
          </label>
          <textarea
            rows={3}
            placeholder="Specify date ranges, document types, departments, or keyword parameters requested by the citizen..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full text-sm px-3.5 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-600 resize-none"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
              Department
            </label>
            <select
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="w-full text-sm px-3 py-2 rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="Public Works">Public Works</option>
              <option value="Administration">Administration</option>
              <option value="Procurement">Procurement</option>
              <option value="Finance">Finance</option>
              <option value="Public Safety">Public Safety</option>
              <option value="Planning & Zoning">Planning & Zoning</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
              Priority
            </label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value as RequestPriority)}
              className="w-full text-sm px-3 py-2 rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="Low">Low (Standard)</option>
              <option value="Medium">Medium</option>
              <option value="High">High (Urgent FOIA)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
              Assigned Staff
            </label>
            <select
              value={assignedTo}
              onChange={(e) => setAssignedTo(e.target.value)}
              className="w-full text-sm px-3 py-2 rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="City Clerk">City Clerk</option>
              <option value="Deputy Clerk">Deputy Clerk</option>
              <option value="Records Specialist">Records Specialist</option>
              <option value="Legal Counsel">Legal Counsel</option>
            </select>
          </div>
        </div>

        <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-3">
          <Button variant="outline" type="button" onClick={closeNewRequestModal}>
            Cancel
          </Button>
          <Button variant="primary" type="submit" icon={<Send className="w-4 h-4" />}>
            Log Request & Assign Statutory Deadline
          </Button>
        </div>
      </form>
    </Modal>
  );
};
