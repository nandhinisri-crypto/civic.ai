import { PublicRecord, RecordRequest, RedactionItem, ResponseDraft, NotificationItem } from '../types';

export const initialRecords: PublicRecord[] = [
  {
    id: 'DOC-901',
    document: 'Road_Construction_2025.pdf',
    type: 'PDF',
    uploadedBy: 'City Clerk',
    uploadDate: 'Sep 10, 2026',
    size: '4.2 MB',
    status: 'Indexed',
    category: 'Infrastructure',
    tags: ['Roads', 'Contracts', '2025']
  },
  {
    id: 'DOC-902',
    document: 'City_Council_Minutes_March.pdf',
    type: 'PDF',
    uploadedBy: 'Administration',
    uploadDate: 'Sep 08, 2026',
    size: '1.8 MB',
    status: 'Indexed',
    category: 'Governance',
    tags: ['Council', 'Minutes', 'Voting']
  },
  {
    id: 'DOC-903',
    document: 'Public_Works_Contract.docx',
    type: 'DOCX',
    uploadedBy: 'Public Works Dept',
    uploadDate: 'Sep 06, 2026',
    size: '850 KB',
    status: 'Review Needed',
    category: 'Procurement',
    tags: ['Contracts', 'Vendors', 'PII Alert']
  },
  {
    id: 'DOC-904',
    document: 'Annual_Budget_2026.pdf',
    type: 'PDF',
    uploadedBy: 'Finance Division',
    uploadDate: 'Sep 04, 2026',
    size: '12.4 MB',
    status: 'Indexed',
    category: 'Finance',
    tags: ['Budget', 'Fiscal 2026', 'Appropriations']
  },
  {
    id: 'DOC-905',
    document: 'Infrastructure_Project_Report.pdf',
    type: 'PDF',
    uploadedBy: 'Engineering',
    uploadDate: 'Sep 01, 2026',
    size: '6.1 MB',
    status: 'Redacted',
    category: 'Public Works',
    tags: ['Engineering', 'Zoning', 'Environmental']
  },
  {
    id: 'DOC-906',
    document: 'Zoning_Board_Variance_App_2026.pdf',
    type: 'PDF',
    uploadedBy: 'Planning Dept',
    uploadDate: 'Aug 28, 2026',
    size: '3.5 MB',
    status: 'Indexed',
    category: 'Zoning',
    tags: ['Permits', 'Land Use']
  }
];

export const initialRequests: RecordRequest[] = [
  {
    id: 'REQ-1024',
    requester: 'John Carter',
    email: 'j.carter@journalism-today.org',
    topic: '2025 Road Construction Records',
    description: 'All engineering blueprints, contractor bidding submissions, and change order approvals for the Main Street repaving project.',
    receivedDate: 'Sep 10, 2026',
    deadline: 'Sep 25, 2026',
    status: 'Processing',
    priority: 'High',
    department: 'Public Works',
    assignedTo: 'City Clerk'
  },
  {
    id: 'REQ-1023',
    requester: 'Emily Davis',
    email: 'emily.davis@civicwatch.org',
    topic: 'City Council Meeting Minutes',
    description: 'Official transcribed minutes and recorded votes for all executive council sessions held between January and March 2026.',
    receivedDate: 'Sep 08, 2026',
    deadline: 'Sep 23, 2026',
    status: 'Completed',
    priority: 'Medium',
    department: 'Administration',
    assignedTo: 'Deputy Clerk'
  },
  {
    id: 'REQ-1022',
    requester: 'Michael Brown',
    email: 'mbrown@legal-advocacy.com',
    topic: 'Public Works Contracts',
    description: 'Copies of third-party sanitation and waste management vendor contracts executed during fiscal year 2025-2026.',
    receivedDate: 'Sep 06, 2026',
    deadline: 'Sep 21, 2026',
    status: 'Review Required',
    priority: 'High',
    department: 'Procurement',
    assignedTo: 'City Clerk'
  },
  {
    id: 'REQ-1021',
    requester: 'Sarah Wilson',
    email: 'swilson@taxpayer-coalition.net',
    topic: 'Budget Documents',
    description: 'Line-item expenditure reports and departmental budget requests for the Parks and Recreation department.',
    receivedDate: 'Sep 04, 2026',
    deadline: 'Sep 19, 2026',
    status: 'New',
    priority: 'Medium',
    department: 'Finance',
    assignedTo: 'Unassigned'
  },
  {
    id: 'REQ-1020',
    requester: 'David Miller',
    email: 'dmiller@tribune-media.com',
    topic: 'Police Department Equipment Grants',
    description: 'Federal grant application filings and equipment purchase orders for municipal surveillance cameras.',
    receivedDate: 'Aug 30, 2026',
    deadline: 'Sep 14, 2026',
    status: 'Processing',
    priority: 'Low',
    department: 'Public Safety',
    assignedTo: 'Records Specialist'
  }
];

export const initialRedactions: RedactionItem[] = [
  {
    id: 'RED-401',
    requestId: 'REQ-1024',
    documentName: 'Road_Construction_2025.pdf',
    piiType: 'Personal Email',
    confidence: 98,
    snippet: 'Vendor contact lead developer: john.carter@private-email.com (direct personal inbox)',
    originalValue: 'john.carter@private-email.com',
    status: 'Pending',
    location: 'Page 4, Line 18'
  },
  {
    id: 'RED-402',
    requestId: 'REQ-1022',
    documentName: 'Public_Works_Contract.docx',
    piiType: 'Phone Number',
    confidence: 96,
    snippet: 'Subcontractor emergency contact listed as (555) 234-5678 for after-hours calls.',
    originalValue: '(555) 234-5678',
    status: 'Pending',
    location: 'Page 12, Clause 8.2'
  },
  {
    id: 'RED-403',
    requestId: 'REQ-1021',
    documentName: 'Budget_Documents_App.pdf',
    piiType: 'Personal Address',
    confidence: 91,
    snippet: 'Grant applicant residence specified as 742 Evergreen Terrace, Municipal Zone 4.',
    originalValue: '742 Evergreen Terrace',
    status: 'Pending',
    location: 'Page 2, Header Section'
  },
  {
    id: 'RED-404',
    requestId: 'REQ-1020',
    documentName: 'Police_Grant_Form.pdf',
    piiType: 'Social Security Number',
    confidence: 99,
    snippet: 'Individual witness identifier listed as XXX-XX-4321 on background certification.',
    originalValue: 'XXX-XX-4321',
    status: 'Pending',
    location: 'Page 7, Signature Block'
  }
];

export const initialResponseDrafts: ResponseDraft[] = [
  {
    id: 'RSP-801',
    requestId: 'REQ-1024',
    requesterName: 'John Carter',
    topic: '2025 Road Construction Records',
    status: 'Draft',
    lastUpdated: 'Sep 11, 2026 at 09:45 AM',
    attachedRecords: ['Road_Construction_2025_Redacted.pdf', 'Bidding_Summary_2025.pdf'],
    exemptionNotes: 'Redactions applied pursuant to Municipal Freedom of Information Act § 7(1)(b) protecting personal contact information.',
    draftContent: `DEAR JOHN CARTER,

RE: PUBLIC RECORDS REQUEST REQ-1024 (2025 ROAD CONSTRUCTION RECORDS)

This letter serves as the official response from the Office of the City Clerk regarding your public records request submitted on September 10, 2026.

We have conducted a thorough search of municipal records within the Department of Public Works. Enclosed please find 2 responsive document files totaling 4.2 MB.

Please note that certain sensitive personal information (including personal email addresses and direct phone numbers) has been redacted pursuant to FOIA Exemption 4 (Personal Privacy Exemption).

No statutory search or duplication fees were assessed for this request.

Sincerely,

Office of the City Clerk
Municipal Administration Center`
  }
];

export const initialNotifications: NotificationItem[] = [
  {
    id: 'NOT-01',
    title: 'New Records Request Submitted',
    message: 'John Carter submitted REQ-1024 regarding 2025 Road Construction Records.',
    timestamp: '10 mins ago',
    type: 'info',
    read: false
  },
  {
    id: 'NOT-02',
    title: 'AI PII Scan Complete',
    message: 'CIVIC AI identified 4 sensitive PII items requiring review in REQ-1022.',
    timestamp: '1 hour ago',
    type: 'alert',
    read: false
  },
  {
    id: 'NOT-03',
    title: 'Upcoming Statutory Deadline',
    message: 'REQ-1021 (Budget Documents) statutory 15-day deadline expires in 4 days.',
    timestamp: '3 hours ago',
    type: 'warning',
    read: true
  }
];
