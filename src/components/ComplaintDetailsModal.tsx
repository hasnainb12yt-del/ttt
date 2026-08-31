import React from 'react';
import { 
  X, 
  MapPin, 
  User, 
  Calendar, 
  Wrench, 
  CheckCircle2, 
  Clock, 
  CircleDot, 
  ArrowRight,
  FileEdit,
  Tag
} from 'lucide-react';
import { Complaint, ComplaintStatus } from '../types';
import { StatusBadge } from './StatusBadge';
import { CategoryIcon } from './CategoryIcon';

interface ComplaintDetailsModalProps {
  complaint: Complaint | null;
  onClose: () => void;
  onOpenUpdateModal: (complaint: Complaint) => void;
  canUpdate: boolean;
}

export const ComplaintDetailsModal: React.FC<ComplaintDetailsModalProps> = ({
  complaint,
  onClose,
  onOpenUpdateModal,
  canUpdate
}) => {
  if (!complaint) return null;

  // Stepper definition
  const steps: { key: ComplaintStatus; label: string }[] = [
    { key: 'pending', label: 'Submitted' },
    { key: 'pending', label: 'Reviewed' },
    { key: 'in_progress', label: 'In-Progress' },
    { key: 'resolved', label: 'Resolved' }
  ];

  // Determine current active step index
  let activeIndex = 0;
  if (complaint.status === 'resolved') {
    activeIndex = 3;
  } else if (complaint.status === 'in_progress') {
    activeIndex = 2;
  } else if (complaint.timeline.length > 1) {
    activeIndex = 1;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity animate-in fade-in"
        onClick={onClose}
      />

      {/* Modal Card */}
      <div 
        id="complaint-details-modal"
        className="bg-white w-full max-w-2xl rounded-2xl shadow-level-2 border border-[#c1c6d6]/60 p-6 md:p-8 relative z-10 max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-200"
      >
        {/* Header */}
        <div className="flex items-start justify-between pb-4 border-b border-[#ebeef4] gap-3">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-xs font-mono font-bold text-[#005bbf] bg-[#005bbf]/10 px-2 py-0.5 rounded-md">
                {complaint.id}
              </span>
              <StatusBadge status={complaint.status} />
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-[#181c20]">
              {complaint.title}
            </h2>
          </div>

          <button
            id="close-details-modal-btn"
            onClick={onClose}
            className="p-1.5 rounded-full text-[#727785] hover:text-[#181c20] hover:bg-[#f1f4fa] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Tracker Stepper (As per Design System Guidelines) */}
        <div className="py-6 border-b border-[#ebeef4]">
          <div className="text-xs font-bold uppercase tracking-wider text-[#727785] mb-4">
            Resolution Progress Tracker
          </div>
          
          <div className="grid grid-cols-4 gap-2 relative">
            {/* Connecting line */}
            <div className="absolute top-4 left-6 right-6 h-0.5 bg-[#ebeef4] -z-0" />

            {steps.map((step, idx) => {
              const isCompleted = idx <= activeIndex;
              const isCurrent = idx === activeIndex;
              const isResolved = step.label === 'Resolved' && isCompleted;

              return (
                <div key={idx} className="flex flex-col items-center text-center relative z-10">
                  <div 
                    className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-all ${
                      isResolved
                        ? 'bg-[#006e2c] text-white ring-4 ring-[#86f898]/30'
                        : isCompleted
                        ? 'bg-[#005bbf] text-white ring-4 ring-[#adc7ff]/30'
                        : 'bg-[#ebeef4] text-[#727785]'
                    }`}
                  >
                    {isResolved ? (
                      <CheckCircle2 className="w-4 h-4" />
                    ) : isCompleted ? (
                      idx + 1
                    ) : (
                      idx + 1
                    )}
                  </div>
                  <span className={`text-xs mt-2 font-medium ${
                    isCurrent ? 'text-[#005bbf] font-bold' : isCompleted ? 'text-[#181c20]' : 'text-[#727785]'
                  }`}>
                    {step.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Metadata Details Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-5 border-b border-[#ebeef4] text-xs">
          <div className="flex items-center gap-2 text-[#414754]">
            <MapPin className="w-4 h-4 text-[#727785]" />
            <span><strong className="text-[#181c20]">Location:</strong> {complaint.location}</span>
          </div>

          <div className="flex items-center gap-2 text-[#414754]">
            <User className="w-4 h-4 text-[#727785]" />
            <span><strong className="text-[#181c20]">Reported By:</strong> {complaint.submittedBy} ({complaint.studentClass})</span>
          </div>

          <div className="flex items-center gap-2 text-[#414754]">
            <Calendar className="w-4 h-4 text-[#727785]" />
            <span><strong className="text-[#181c20]">Reported Date:</strong> {complaint.createdAt}</span>
          </div>

          <div className="flex items-center gap-2 text-[#414754]">
            <Tag className="w-4 h-4 text-[#727785]" />
            <span><strong className="text-[#181c20]">Category:</strong> {complaint.categoryLabel}</span>
          </div>

          {complaint.assignedTechnician && (
            <div className="flex items-center gap-2 text-[#414754] sm:col-span-2">
              <Wrench className="w-4 h-4 text-[#805600]" />
              <span><strong className="text-[#181c20]">Assigned Specialist:</strong> {complaint.assignedTechnician}</span>
            </div>
          )}
        </div>

        {/* Detailed Description */}
        <div className="py-5 border-b border-[#ebeef4]">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#727785] mb-2">
            Detailed Issue Summary
          </h4>
          <p className="text-sm text-[#181c20] leading-relaxed bg-[#f7f9ff] p-4 rounded-xl border border-[#c1c6d6]/40">
            {complaint.description}
          </p>
        </div>

        {/* Activity & Timeline Log */}
        <div className="py-5">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#727785] mb-3">
            Status History & Work Notes
          </h4>
          <div className="space-y-3">
            {complaint.timeline.map((entry, idx) => (
              <div 
                key={idx} 
                className="bg-[#f1f4fa] p-3.5 rounded-xl border border-[#c1c6d6]/30 text-xs flex flex-col gap-1"
              >
                <div className="flex justify-between items-center">
                  <span className="font-bold text-[#181c20] flex items-center gap-1.5">
                    <StatusBadge status={entry.status} showIcon={false} className="px-2 py-0.5 text-[10px]" />
                    {entry.title}
                  </span>
                  <span className="text-[11px] text-[#727785]">{entry.timestamp}</span>
                </div>
                <p className="text-[#414754] text-xs mt-0.5">{entry.note}</p>
                <span className="text-[11px] text-[#727785] italic">Logged by: {entry.author}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-4 border-t border-[#ebeef4] flex justify-between items-center gap-3">
          <button
            id="modal-close-action-btn"
            onClick={onClose}
            className="text-xs font-semibold text-[#414754] hover:text-[#181c20] px-4 py-2 rounded-lg hover:bg-[#f1f4fa] transition-colors"
          >
            Close
          </button>

          <button
            id="modal-update-status-btn"
            onClick={() => {
              onClose();
              onOpenUpdateModal(complaint);
            }}
            className="bg-[#005bbf] text-white text-xs font-bold px-5 py-2 rounded-lg hover:bg-[#004493] transition-colors flex items-center gap-1.5 shadow-level-1"
          >
            <FileEdit className="w-3.5 h-3.5" />
            Update Status / Notes
          </button>
        </div>
      </div>
    </div>
  );
};
