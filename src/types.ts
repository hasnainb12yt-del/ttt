export type ComplaintStatus = 'pending' | 'in_progress' | 'resolved';

export type IssueCategory =
  | 'classroom'
  | 'furniture'
  | 'maintenance'
  | 'it'
  | 'student_services'
  | 'other';

export interface TimelineEntry {
  status: ComplaintStatus;
  title: string;
  timestamp: string;
  note: string;
  author: string;
}

export interface Complaint {
  id: string;
  title: string;
  description: string;
  category: IssueCategory;
  categoryLabel: string;
  status: ComplaintStatus;
  studentName: string;
  studentClass: string;
  location: string;
  submittedBy: string;
  createdAt: string;
  updatedAt: string;
  resolvedAt?: string;
  assignedTechnician?: string;
  iconName?: string;
  timeline: TimelineEntry[];
}

export type NavTab = 'home' | 'my-complaints' | 'report-issue' | 'dashboard' | 'all-reports';
