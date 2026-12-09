export type NavigationPage = 
  | 'login' 
  | 'dashboard' 
  | 'records' 
  | 'requests' 
  | 'ai-search' 
  | 'redaction' 
  | 'responses';

export type RequestStatus = 'New' | 'Processing' | 'Review Required' | 'Completed';
export type RequestPriority = 'High' | 'Medium' | 'Low';
export type RecordStatus = 'Indexed' | 'Review Needed' | 'Redacted' | 'Processing';
export type PIIConfidenceCategory = 'Personal Email' | 'Phone Number' | 'Personal Address' | 'Social Security Number' | 'Financial Info';
export type RedactionStatus = 'Pending' | 'Approved' | 'Kept';

export interface PublicRecord {
  id: string;
  document: string;
  type: 'PDF' | 'DOCX' | 'TXT' | 'XLSX';
  uploadedBy: string;
  uploadDate: string;
  size: string;
  status: RecordStatus;
  category: string;
  tags: string[];
}

export interface RecordRequest {
  id: string;
  requester: string;
  email: string;
  topic: string;
  description: string;
  receivedDate: string;
  deadline: string;
  status: RequestStatus;
  priority: RequestPriority;
  department: string;
  assignedTo: string;
}

export interface RedactionItem {
  id: string;
  requestId: string;
  documentName: string;
  piiType: PIIConfidenceCategory;
  confidence: number; // percentage e.g. 98
  snippet: string;
  originalValue: string;
  status: RedactionStatus;
  location: string;
}

export interface ResponseDraft {
  id: string;
  requestId: string;
  requesterName: string;
  topic: string;
  status: 'Draft' | 'Under Review' | 'Approved' | 'Released';
  lastUpdated: string;
  draftContent: string;
  attachedRecords: string[];
  exemptionNotes?: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  type: 'info' | 'warning' | 'success' | 'alert';
  read: boolean;
}
