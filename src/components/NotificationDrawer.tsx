import React from 'react';
import { X, Bell, CheckCircle2, Clock, RotateCw, ArrowRight } from 'lucide-react';
import { Complaint } from '../types';

interface NotificationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  complaints: Complaint[];
  onSelectComplaint: (complaint: Complaint) => void;
}

export const NotificationDrawer: React.FC<NotificationDrawerProps> = ({
  isOpen,
  onClose,
  complaints,
  onSelectComplaint
}) => {
  if (!isOpen) return null;

  // Generate notifications based on recent updates
  const notifications = complaints.slice(0, 5).map(c => ({
    complaint: c,
    title: c.status === 'resolved' 
      ? `Issue Resolved: ${c.title}` 
      : c.status === 'in_progress' 
      ? `Technician Assigned: ${c.title}` 
      : `New Report Queued: ${c.title}`,
    time: c.updatedAt,
    status: c.status
  }));

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/30 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Drawer panel */}
      <div 
        id="notification-drawer-panel"
        className="w-full max-w-md bg-white h-full shadow-2xl relative z-10 flex flex-col border-l border-[#c1c6d6]/60 animate-in slide-in-from-right duration-200"
      >
        {/* Drawer Header */}
        <div className="p-4 border-b border-[#ebeef4] flex items-center justify-between bg-[#f7f9ff]">
          <div className="flex items-center gap-2 text-[#005bbf]">
            <Bell className="w-5 h-5" />
            <h3 className="font-bold text-[#181c20] text-base">Portal Activity Feed</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-[#727785] hover:text-[#181c20] hover:bg-[#ebeef4]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Notifications List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {notifications.map((item, idx) => (
            <div
              key={idx}
              onClick={() => {
                onClose();
                onSelectComplaint(item.complaint);
              }}
              className="p-3.5 rounded-xl border border-[#c1c6d6]/40 hover:border-[#005bbf]/40 hover:bg-[#f7f9ff] transition-all cursor-pointer flex gap-3 items-start group shadow-2xs"
            >
              <div className={`p-2 rounded-full mt-0.5 ${
                item.status === 'resolved' 
                  ? 'bg-[#86f898]/30 text-[#006e2c]' 
                  : item.status === 'in_progress' 
                  ? 'bg-[#ffba45]/30 text-[#805600]' 
                  : 'bg-[#ebeef4] text-[#414754]'
              }`}>
                {item.status === 'resolved' ? (
                  <CheckCircle2 className="w-4 h-4" />
                ) : item.status === 'in_progress' ? (
                  <RotateCw className="w-4 h-4" />
                ) : (
                  <Clock className="w-4 h-4" />
                )}
              </div>

              <div className="flex-1">
                <div className="text-xs font-semibold text-[#181c20] group-hover:text-[#005bbf] transition-colors">
                  {item.title}
                </div>
                <div className="text-[11px] text-[#727785] mt-1 flex items-center justify-between">
                  <span>{item.complaint.location}</span>
                  <span>{item.time}</span>
                </div>
              </div>

              <ArrowRight className="w-4 h-4 text-[#c1c6d6] group-hover:text-[#005bbf] group-hover:translate-x-0.5 transition-all self-center" />
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-[#ebeef4] bg-[#f7f9ff] text-center">
          <span className="text-xs text-[#727785]">All campus notifications are synchronized in real time.</span>
        </div>
      </div>
    </div>
  );
};
