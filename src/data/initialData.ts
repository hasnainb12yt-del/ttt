import { Complaint } from '../types';

export const INITIAL_COMPLAINTS: Complaint[] = [
  {
    id: '#CMP-1042',
    title: 'Leaking Pipe',
    description: 'A constant leak in the main laboratory sink causing water accumulation under the bench. Requires urgent plumbing intervention.',
    category: 'maintenance',
    categoryLabel: 'Facility Maintenance',
    status: 'pending',
    studentName: 'Dr. Emily Chen',
    studentClass: 'Faculty / Science Dept',
    location: 'Science Bldg, Rm 204',
    submittedBy: 'Dr. Emily Chen',
    createdAt: 'Today, 09:15 AM',
    updatedAt: 'Just now',
    iconName: 'water_drop',
    timeline: [
      {
        status: 'pending',
        title: 'Report Submitted',
        timestamp: 'Today, 09:15 AM',
        note: 'Issue reported and queued for initial administrative triage.',
        author: 'Dr. Emily Chen'
      }
    ]
  },
  {
    id: '#CMP-1041',
    title: 'No Internet Connection',
    description: 'The Wi-Fi access point in the 3rd floor quiet study zone is continually dropping connections or rejecting logins.',
    category: 'it',
    categoryLabel: 'IT Support',
    status: 'in_progress',
    studentName: 'Alex Mercer',
    studentClass: '11th Grade, Section A',
    location: 'Library, 3rd Floor',
    submittedBy: 'Student (Anon)',
    createdAt: 'Yesterday, 02:30 PM',
    updatedAt: '1 hr ago',
    assignedTechnician: 'Mark Davis (Network Admin)',
    iconName: 'wifi_off',
    timeline: [
      {
        status: 'pending',
        title: 'Report Submitted',
        timestamp: 'Yesterday, 02:30 PM',
        note: 'Student logged connectivity outage in 3rd floor study hub.',
        author: 'Student (Anon)'
      },
      {
        status: 'in_progress',
        title: 'Technician Assigned',
        timestamp: 'Today, 08:30 AM',
        note: 'Network diagnostic scheduled. Resetting switch port 14.',
        author: 'Mark Davis'
      }
    ]
  },
  {
    id: '#CMP-1040',
    title: 'Restroom Supply Restock',
    description: 'Paper towel dispensers and hand soap cartridges require restocking in the east corridor wing.',
    category: 'maintenance',
    categoryLabel: 'Facilities',
    status: 'resolved',
    studentName: 'Marcus Vance',
    studentClass: 'Facilities Staff',
    location: 'Main Hall, East Wing',
    submittedBy: 'Janitorial Staff',
    createdAt: 'Oct 23, 2024, 08:00 AM',
    updatedAt: 'Oct 23, 2024, 11:30 AM',
    resolvedAt: 'Oct 23, 2024',
    assignedTechnician: 'Custodial Services Team',
    iconName: 'cleaning_services',
    timeline: [
      {
        status: 'pending',
        title: 'Report Submitted',
        timestamp: 'Oct 23, 2024, 08:00 AM',
        note: 'Supplies restock ticket created.',
        author: 'Janitorial Staff'
      },
      {
        status: 'in_progress',
        title: 'Supplies Dispatched',
        timestamp: 'Oct 23, 2024, 09:45 AM',
        note: 'Dispenser cartridges replaced with inventory stock.',
        author: 'Custodial Staff'
      },
      {
        status: 'resolved',
        title: 'Issue Resolved',
        timestamp: 'Oct 23, 2024, 11:30 AM',
        note: 'All dispensers filled and verified sanitary.',
        author: 'Lead Custodian'
      }
    ]
  },
  {
    id: '#CMP-1039',
    title: 'Broken chair in Room 102',
    description: 'The backrest of a student chair in the second row is detached. Reported by John D.',
    category: 'furniture',
    categoryLabel: 'Furniture / Maintenance',
    status: 'resolved',
    studentName: 'John Doe',
    studentClass: '10th Grade, Section B',
    location: 'Room 102, Academic Block',
    submittedBy: 'John D.',
    createdAt: 'Today, 08:00 AM',
    updatedAt: '2 hrs ago',
    resolvedAt: 'Today, 10:15 AM',
    assignedTechnician: 'Carpentry Services',
    iconName: 'chair',
    timeline: [
      {
        status: 'pending',
        title: 'Report Submitted',
        timestamp: 'Today, 08:00 AM',
        note: 'Broken backrest on classroom chair in Row 2.',
        author: 'John D.'
      },
      {
        status: 'in_progress',
        title: 'Repair In Progress',
        timestamp: 'Today, 09:10 AM',
        note: 'Chair swapped with spare ergonomic seating; broken unit sent to shop.',
        author: 'Facilities Team'
      },
      {
        status: 'resolved',
        title: 'Work Completed',
        timestamp: 'Today, 10:15 AM',
        note: 'Replacement securely placed in Room 102.',
        author: 'Facilities Lead'
      }
    ]
  },
  {
    id: '#CMP-1038',
    title: 'AC not working in Library',
    description: 'The main AC unit on the second floor is blowing warm air. Technicians dispatched.',
    category: 'maintenance',
    categoryLabel: 'HVAC / Facilities',
    status: 'in_progress',
    studentName: 'Sarah Jenkins',
    studentClass: '12th Grade, Section C',
    location: 'Central Library, 2nd Floor',
    submittedBy: 'Sarah Jenkins',
    createdAt: '1 day ago',
    updatedAt: '1 day ago',
    assignedTechnician: 'Apex HVAC Contractors',
    iconName: 'ac_unit',
    timeline: [
      {
        status: 'pending',
        title: 'Report Submitted',
        timestamp: '1 day ago',
        note: 'High ambient temperature in 2nd floor library.',
        author: 'Sarah Jenkins'
      },
      {
        status: 'in_progress',
        title: 'HVAC Tech Dispatched',
        timestamp: '1 day ago',
        note: 'Thermostat sensor diagnostic underway. Compressor unit inspection scheduled.',
        author: 'Campus Operations'
      }
    ]
  },
  {
    id: '#CMP-1037',
    title: 'Projector cable missing',
    description: 'The HDMI cable connecting the podium to the overhead projector in Hall B is missing.',
    category: 'it',
    categoryLabel: 'IT Support / Classrooms',
    status: 'pending',
    studentName: 'Prof. Alan Vance',
    studentClass: 'Department of History',
    location: 'Lecture Hall B',
    submittedBy: 'Prof. Alan Vance',
    createdAt: 'Just now',
    updatedAt: 'Just now',
    iconName: 'cable',
    timeline: [
      {
        status: 'pending',
        title: 'Report Submitted',
        timestamp: 'Just now',
        note: 'Lecture Hall B missing HDMI 2.0 cable for multimedia podium.',
        author: 'Prof. Alan Vance'
      }
    ]
  },
  {
    id: '#CMP-1036',
    title: 'Broken Projector in Room 302',
    description: 'Ceiling mounted EPSON projector lamp flickers violently before shutting off after 5 minutes.',
    category: 'classroom',
    categoryLabel: 'Facilities',
    status: 'in_progress',
    studentName: 'Jane Doe',
    studentClass: '10th Grade, Section B',
    location: 'Room 302, Senior Wing',
    submittedBy: 'Jane Doe',
    createdAt: 'Oct 24, 2024',
    updatedAt: 'Last updated 2 days ago',
    assignedTechnician: 'Media Services Team',
    iconName: 'videocam',
    timeline: [
      {
        status: 'pending',
        title: 'Report Submitted',
        timestamp: 'Oct 24, 2024',
        note: 'Projector lamp failure during Physics class.',
        author: 'Jane Doe'
      },
      {
        status: 'in_progress',
        title: 'Part Ordered',
        timestamp: 'Oct 25, 2024',
        note: 'Replacement bulb unit requisitioned from tech inventory.',
        author: 'Media Tech'
      }
    ]
  },
  {
    id: '#CMP-1035',
    title: 'Wi-Fi Connectivity Issues',
    description: 'Intermittent signal loss in Student Union Cafeteria during lunchtime peak hours.',
    category: 'it',
    categoryLabel: 'IT Support',
    status: 'resolved',
    studentName: 'Jane Doe',
    studentClass: '10th Grade, Section B',
    location: 'Student Union Cafeteria',
    submittedBy: 'Jane Doe',
    createdAt: 'Oct 15, 2024',
    updatedAt: 'Oct 18, 2024',
    resolvedAt: 'Oct 18',
    assignedTechnician: 'Network Operations',
    iconName: 'wifi',
    timeline: [
      {
        status: 'pending',
        title: 'Report Submitted',
        timestamp: 'Oct 15, 2024',
        note: 'Wi-Fi dropped frames in cafeteria area.',
        author: 'Jane Doe'
      },
      {
        status: 'in_progress',
        title: 'Access Point Rebalanced',
        timestamp: 'Oct 16, 2024',
        note: 'Added secondary 5GHz AP channel to cafeteria ceiling.',
        author: 'Network Ops'
      },
      {
        status: 'resolved',
        title: 'Resolved on Oct 18',
        timestamp: 'Oct 18, 2024',
        note: 'Speed tests show stable 150Mbps across dining hall.',
        author: 'Network Ops'
      }
    ]
  },
  {
    id: '#CMP-1034',
    title: 'Cafeteria Food Quality',
    description: 'Salad bar cooling counter was at room temperature during lunch service yesterday.',
    category: 'student_services',
    categoryLabel: 'Student Services',
    status: 'pending',
    studentName: 'Jane Doe',
    studentClass: '10th Grade, Section B',
    location: 'Dining Hall Station 3',
    submittedBy: 'Jane Doe',
    createdAt: 'Oct 26, 2024',
    updatedAt: 'Awaiting review',
    iconName: 'restaurant',
    timeline: [
      {
        status: 'pending',
        title: 'Awaiting review',
        timestamp: 'Oct 26, 2024',
        note: 'Report received and routed to Food & Health Safety supervisor.',
        author: 'Jane Doe'
      }
    ]
  },
  {
    id: '#CMP-1033',
    title: 'Library Printer Offline',
    description: 'Black and white laser printer #2 displaying "Paper Jam in Tray 1" despite being empty.',
    category: 'it',
    categoryLabel: 'IT Support',
    status: 'in_progress',
    studentName: 'Jane Doe',
    studentClass: '10th Grade, Section B',
    location: 'Library Printing Station',
    submittedBy: 'Jane Doe',
    createdAt: 'Oct 20, 2024',
    updatedAt: 'Last updated yesterday',
    assignedTechnician: 'Student Tech Helpdesk',
    iconName: 'print',
    timeline: [
      {
        status: 'pending',
        title: 'Report Submitted',
        timestamp: 'Oct 20, 2024',
        note: 'Laser printer error code 42.',
        author: 'Jane Doe'
      },
      {
        status: 'in_progress',
        title: 'Feed Roller Inspected',
        timestamp: 'Oct 21, 2024',
        note: 'Technician clearing internal sensor paper fragment.',
        author: 'Helpdesk Tech'
      }
    ]
  }
];

const STORAGE_KEY = 'school_complaints_portal_v1';

export function loadComplaints(): Complaint[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (e) {
    console.error('Failed to load complaints from localStorage', e);
  }
  return INITIAL_COMPLAINTS;
}

export function saveComplaints(complaints: Complaint[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(complaints));
  } catch (e) {
    console.error('Failed to save complaints to localStorage', e);
  }
}
