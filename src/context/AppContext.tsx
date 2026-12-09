import React, { createContext, useContext, useState } from 'react';
import { 
  NavigationPage, 
  PublicRecord, 
  RecordRequest, 
  RedactionItem, 
  ResponseDraft, 
  NotificationItem,
  RequestStatus,
  RedactionStatus
} from '../types';
import { 
  initialRecords, 
  initialRequests, 
  initialRedactions, 
  initialResponseDrafts, 
  initialNotifications 
} from '../data/mockData';

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'info' | 'warning' | 'error';
}

interface AppContextType {
  isAuthenticated: boolean;
  activePage: NavigationPage;
  records: PublicRecord[];
  requests: RecordRequest[];
  redactions: RedactionItem[];
  drafts: ResponseDraft[];
  notifications: NotificationItem[];
  unreadCount: number;
  toasts: Toast[];
  
  // Selected items for detail modals
  selectedRecord: PublicRecord | null;
  selectedRequest: RecordRequest | null;
  
  // Modal states
  isNewRequestModalOpen: boolean;
  isViewDocumentModalOpen: boolean;
  isViewRequestModalOpen: boolean;
  isSettingsModalOpen: boolean;
  isHelpModalOpen: boolean;
  isProfileModalOpen: boolean;
  isMobileSidebarOpen: boolean;

  // Actions
  login: (email?: string, password?: string) => void;
  logout: () => void;
  setActivePage: (page: NavigationPage) => void;
  addRecord: (record: Omit<PublicRecord, 'id' | 'uploadDate' | 'size' | 'status'> & { file?: File }) => void;
  addRequest: (request: Omit<RecordRequest, 'id' | 'receivedDate' | 'status' | 'deadline'> & { deadline?: string }) => void;
  updateRequestStatus: (id: string, status: RequestStatus) => void;
  updateRedactionStatus: (id: string, status: RedactionStatus) => void;
  updateDraftContent: (id: string, content: string) => void;
  markNotificationsAsRead: () => void;
  showToast: (message: string, type?: Toast['type']) => void;
  removeToast: (id: string) => void;
  
  // Modal toggles
  openNewRequestModal: () => void;
  closeNewRequestModal: () => void;
  openViewDocumentModal: (record: PublicRecord) => void;
  closeViewDocumentModal: () => void;
  openViewRequestModal: (request: RecordRequest) => void;
  closeViewRequestModal: () => void;
  openSettingsModal: () => void;
  closeSettingsModal: () => void;
  openHelpModal: () => void;
  closeHelpModal: () => void;
  openProfileModal: () => void;
  closeProfileModal: () => void;
  toggleMobileSidebar: () => void;
  closeMobileSidebar: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true); // Start logged in for seamless dev/preview
  const [activePage, setActivePage] = useState<NavigationPage>('dashboard');
  const [records, setRecords] = useState<PublicRecord[]>(initialRecords);
  const [requests, setRequests] = useState<RecordRequest[]>(initialRequests);
  const [redactions, setRedactions] = useState<RedactionItem[]>(initialRedactions);
  const [drafts, setDrafts] = useState<ResponseDraft[]>(initialResponseDrafts);
  const [notifications, setNotifications] = useState<NotificationItem[]>(initialNotifications);
  const [toasts, setToasts] = useState<Toast[]>([]);

  const [selectedRecord, setSelectedRecord] = useState<PublicRecord | null>(null);
  const [selectedRequest, setSelectedRequest] = useState<RecordRequest | null>(null);

  const [isNewRequestModalOpen, setIsNewRequestModalOpen] = useState<boolean>(false);
  const [isViewDocumentModalOpen, setIsViewDocumentModalOpen] = useState<boolean>(false);
  const [isViewRequestModalOpen, setIsViewRequestModalOpen] = useState<boolean>(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState<boolean>(false);
  const [isHelpModalOpen, setIsHelpModalOpen] = useState<boolean>(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState<boolean>(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState<boolean>(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  const showToast = (message: string, type: Toast['type'] = 'info') => {
    const id = 'toast-' + Date.now() + '-' + Math.random().toString(36).substring(2, 5);
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const login = () => {
    setIsAuthenticated(true);
    setActivePage('dashboard');
    showToast('Successfully authenticated. Welcome back, City Clerk.', 'success');
  };

  const logout = () => {
    setIsAuthenticated(false);
    setActivePage('login');
    showToast('You have been logged out of CIVIC AI.', 'info');
  };

  const addRecord = (newRec: Omit<PublicRecord, 'id' | 'uploadDate' | 'size' | 'status'> & { file?: File }) => {
    const nextNum = records.length + 901;
    const sizeStr = newRec.file ? `${(newRec.file.size / (1024 * 1024)).toFixed(1)} MB` : '2.4 MB';
    const ext = newRec.document.split('.').pop()?.toUpperCase() || 'PDF';

    const recordItem: PublicRecord = {
      id: `DOC-${nextNum}`,
      document: newRec.document,
      type: (['PDF', 'DOCX', 'TXT', 'XLSX'].includes(ext) ? ext : 'PDF') as PublicRecord['type'],
      uploadedBy: newRec.uploadedBy || 'City Clerk',
      uploadDate: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
      size: sizeStr,
      status: 'Indexed',
      category: newRec.category || 'General',
      tags: newRec.tags || ['Uploaded', 'CIVIC AI']
    };

    setRecords(prev => [recordItem, ...prev]);
    showToast(`File "${recordItem.document}" uploaded and indexed successfully.`, 'success');
  };

  const addRequest = (newReq: Omit<RecordRequest, 'id' | 'receivedDate' | 'status' | 'deadline'> & { deadline?: string }) => {
    const nextId = `REQ-${1025 + requests.length - 5}`;
    const today = new Date();
    const deadlineDate = new Date();
    deadlineDate.setDate(today.getDate() + 15);

    const reqItem: RecordRequest = {
      id: nextId,
      requester: newReq.requester,
      email: newReq.email,
      topic: newReq.topic,
      description: newReq.description,
      receivedDate: today.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
      deadline: deadlineDate.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
      status: 'New',
      priority: newReq.priority || 'Medium',
      department: newReq.department || 'Public Administration',
      assignedTo: newReq.assignedTo || 'City Clerk'
    };

    setRequests(prev => [reqItem, ...prev]);
    showToast(`New public record request ${reqItem.id} logged.`, 'success');
  };

  const updateRequestStatus = (id: string, status: RequestStatus) => {
    setRequests(prev => prev.map(r => r.id === id ? { ...r, status } : r));
    showToast(`Request ${id} status updated to "${status}".`, 'info');
  };

  const updateRedactionStatus = (id: string, status: RedactionStatus) => {
    setRedactions(prev => prev.map(item => item.id === id ? { ...item, status } : item));
    const label = status === 'Approved' ? 'approved for redaction' : 'marked as kept';
    showToast(`PII item ${id} ${label}.`, status === 'Approved' ? 'success' : 'warning');
  };

  const updateDraftContent = (id: string, content: string) => {
    setDrafts(prev => prev.map(d => d.id === id ? { ...d, draftContent: content, lastUpdated: 'Just now' } : d));
    showToast('Response draft updated successfully.', 'success');
  };

  const markNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  return (
    <AppContext.Provider
      value={{
        isAuthenticated,
        activePage,
        records,
        requests,
        redactions,
        drafts,
        notifications,
        unreadCount,
        toasts,
        selectedRecord,
        selectedRequest,
        isNewRequestModalOpen,
        isViewDocumentModalOpen,
        isViewRequestModalOpen,
        isSettingsModalOpen,
        isHelpModalOpen,
        isProfileModalOpen,
        isMobileSidebarOpen,

        login,
        logout,
        setActivePage,
        addRecord,
        addRequest,
        updateRequestStatus,
        updateRedactionStatus,
        updateDraftContent,
        markNotificationsAsRead,
        showToast,
        removeToast,

        openNewRequestModal: () => setIsNewRequestModalOpen(true),
        closeNewRequestModal: () => setIsNewRequestModalOpen(false),
        openViewDocumentModal: (rec) => { setSelectedRecord(rec); setIsViewDocumentModalOpen(true); },
        closeViewDocumentModal: () => { setIsViewDocumentModalOpen(false); setSelectedRecord(null); },
        openViewRequestModal: (req) => { setSelectedRequest(req); setIsViewRequestModalOpen(true); },
        closeViewRequestModal: () => { setIsViewRequestModalOpen(false); setSelectedRequest(null); },
        openSettingsModal: () => setIsSettingsModalOpen(true),
        closeSettingsModal: () => setIsSettingsModalOpen(false),
        openHelpModal: () => setIsHelpModalOpen(true),
        closeHelpModal: () => setIsHelpModalOpen(false),
        openProfileModal: () => setIsProfileModalOpen(true),
        closeProfileModal: () => setIsProfileModalOpen(false),
        toggleMobileSidebar: () => setIsMobileSidebarOpen(prev => !prev),
        closeMobileSidebar: () => setIsMobileSidebarOpen(false),
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
