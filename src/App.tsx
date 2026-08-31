/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Complaint, ComplaintStatus, NavTab } from './types';
import { loadComplaints, saveComplaints } from './data/initialData';
import { TopNavBar } from './components/TopNavBar';
import { Footer } from './components/Footer';
import { HomeScreen } from './components/HomeScreen';
import { ReportIssueScreen } from './components/ReportIssueScreen';
import { MyComplaintsScreen } from './components/MyComplaintsScreen';
import { DashboardScreen } from './components/DashboardScreen';
import { ComplaintDetailsModal } from './components/ComplaintDetailsModal';
import { UpdateStatusModal } from './components/UpdateStatusModal';
import { InfoModal } from './components/InfoModal';
import { NotificationDrawer } from './components/NotificationDrawer';

export default function App() {
  const [complaints, setComplaints] = useState<Complaint[]>(() => loadComplaints());
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);
  const [updatingComplaint, setUpdatingComplaint] = useState<Complaint | null>(null);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  // Info Modal state
  const [infoModalData, setInfoModalData] = useState<{ isOpen: boolean; title: string; content: string }>({
    isOpen: false,
    title: '',
    content: ''
  });

  // Current logged in user profile
  const [currentUser, setCurrentUser] = useState<{
    name: string;
    role: 'student' | 'staff';
    grade: string;
  }>({
    name: 'Jane Doe',
    role: 'student',
    grade: '10th Grade, Section B'
  });

  // Save to localStorage when complaints update
  useEffect(() => {
    saveComplaints(complaints);
  }, [complaints]);

  // Handle new complaint creation
  const handleCreateComplaint = (
    newReport: Omit<Complaint, 'id' | 'createdAt' | 'updatedAt' | 'timeline'>
  ): Complaint => {
    const nextNum = complaints.length + 1033;
    const newId = `#CMP-${nextNum}`;
    const timestamp = 'Just now';

    const complaint: Complaint = {
      ...newReport,
      id: newId,
      createdAt: 'Today, ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      updatedAt: timestamp,
      timeline: [
        {
          status: 'pending',
          title: 'Report Submitted',
          timestamp: 'Today, ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          note: `Issue reported: ${newReport.title}. Forwarded to department queue.`,
          author: newReport.studentName
        }
      ]
    };

    setComplaints((prev) => [complaint, ...prev]);
    return complaint;
  };

  // Handle status update
  const handleSaveStatusUpdate = (
    complaintId: string,
    newStatus: ComplaintStatus,
    assignedTech: string,
    note: string
  ) => {
    setComplaints((prev) =>
      prev.map((c) => {
        if (c.id === complaintId) {
          const nowStr = 'Today, ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
          const newTimeline = [...c.timeline];
          
          let title = 'Status Updated';
          if (newStatus === 'resolved') title = 'Issue Resolved';
          else if (newStatus === 'in_progress') title = 'Maintenance In Progress';
          else if (newStatus === 'pending') title = 'Status Reset to Pending';

          newTimeline.push({
            status: newStatus,
            title,
            timestamp: nowStr,
            note: note || (newStatus === 'resolved' ? 'Issue marked as resolved by administrator.' : `Assigned to ${assignedTech || 'staff'}.`),
            author: currentUser.name + (currentUser.role === 'staff' ? ' (Staff)' : '')
          });

          return {
            ...c,
            status: newStatus,
            assignedTechnician: assignedTech || c.assignedTechnician,
            updatedAt: 'Just now',
            resolvedAt: newStatus === 'resolved' ? new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : c.resolvedAt,
            timeline: newTimeline
          };
        }
        return c;
      })
    );

    // If modal was open for this complaint, update selected object
    if (selectedComplaint && selectedComplaint.id === complaintId) {
      setSelectedComplaint((prev) => {
        if (!prev) return null;
        return {
          ...prev,
          status: newStatus,
          assignedTechnician: assignedTech || prev.assignedTechnician,
          updatedAt: 'Just now'
        };
      });
    }
  };

  const handleToggleUserRole = () => {
    if (currentUser.role === 'student') {
      setCurrentUser({
        name: 'Admin Coordinator',
        role: 'staff',
        grade: 'Campus Facilities Administration'
      });
    } else {
      setCurrentUser({
        name: 'Jane Doe',
        role: 'student',
        grade: '10th Grade, Section B'
      });
    }
  };

  const handleOpenInfoModal = (title: string, content: string) => {
    setInfoModalData({
      isOpen: true,
      title,
      content
    });
  };

  const handleCloseInfoModal = () => {
    setInfoModalData((prev) => ({ ...prev, isOpen: false }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f7f9ff] text-[#181c20] font-['Inter',sans-serif]">
      {/* Shared Navigation Header */}
      <TopNavBar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        unreadCount={complaints.filter(c => c.status === 'pending').length}
        onOpenNotifications={() => setIsNotificationsOpen(true)}
        currentUser={currentUser}
        onToggleUserRole={handleToggleUserRole}
      />

      {/* Main Content Area with pattern */}
      <main className="flex-grow w-full max-w-[1200px] mx-auto px-6 md:px-12 py-8 bg-pattern">
        {activeTab === 'home' && (
          <HomeScreen
            complaints={complaints}
            onNavigate={setActiveTab}
            onSelectComplaint={(c) => setSelectedComplaint(c)}
          />
        )}

        {activeTab === 'my-complaints' && (
          <MyComplaintsScreen
            complaints={complaints}
            onSelectComplaint={(c) => setSelectedComplaint(c)}
            onNavigate={setActiveTab}
            currentUserName={currentUser.name}
          />
        )}

        {activeTab === 'report-issue' && (
          <ReportIssueScreen
            currentUser={currentUser}
            onSubmitReport={handleCreateComplaint}
            onNavigate={setActiveTab}
          />
        )}

        {(activeTab === 'dashboard' || activeTab === 'all-reports') && (
          <DashboardScreen
            complaints={complaints}
            onSelectComplaint={(c) => setSelectedComplaint(c)}
            onOpenUpdateModal={(c) => setUpdatingComplaint(c)}
            onNavigate={setActiveTab}
          />
        )}
      </main>

      {/* Shared Institutional Footer */}
      <Footer onOpenInfoModal={handleOpenInfoModal} />

      {/* Detailed Complaint Modal */}
      <ComplaintDetailsModal
        complaint={selectedComplaint}
        onClose={() => setSelectedComplaint(null)}
        onOpenUpdateModal={(c) => setUpdatingComplaint(c)}
        canUpdate={true}
      />

      {/* Update Status / Triage Modal */}
      <UpdateStatusModal
        complaint={updatingComplaint}
        isOpen={!!updatingComplaint}
        onClose={() => setUpdatingComplaint(null)}
        onSave={handleSaveStatusUpdate}
        currentStaffName={currentUser.name}
      />

      {/* Notifications Drawer */}
      <NotificationDrawer
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
        complaints={complaints}
        onSelectComplaint={(c) => setSelectedComplaint(c)}
      />

      {/* Information / Policy Modal */}
      <InfoModal
        isOpen={infoModalData.isOpen}
        title={infoModalData.title}
        content={infoModalData.content}
        onClose={handleCloseInfoModal}
      />
    </div>
  );
}
