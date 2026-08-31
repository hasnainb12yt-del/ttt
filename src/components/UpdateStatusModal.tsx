import React, { useState } from 'react';
import { X, CheckCircle2, RotateCw, Clock, Save, User } from 'lucide-react';
import { Complaint, ComplaintStatus } from '../types';

interface UpdateStatusModalProps {
  complaint: Complaint | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (
    complaintId: string, 
    newStatus: ComplaintStatus, 
    assignedTech: string, 
    note: string
  ) => void;
  currentStaffName: string;
}

export const UpdateStatusModal: React.FC<UpdateStatusModalProps> = ({
  complaint,
  isOpen,
  onClose,
  onSave,
  currentStaffName
}) => {
  if (!isOpen || !complaint) return null;

  const [status, setStatus] = useState<ComplaintStatus>(complaint.status);
  const [assignedTechnician, setAssignedTechnician] = useState(complaint.assignedTechnician || '');
  const [progressNote, setProgressNote] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(complaint.id, status, assignedTechnician.trim(), progressNote.trim());
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity animate-in fade-in"
        onClick={onClose}
      />

      {/* Modal Card */}
      <div 
        id="update-status-modal-card"
        className="bg-white w-full max-w-lg rounded-2xl shadow-level-2 border border-[#c1c6d6]/60 p-6 relative z-10 animate-in zoom-in-95 duration-200"
      >
        <div className="flex items-center justify-between pb-4 border-b border-[#ebeef4]">
          <div>
            <div className="text-xs font-mono font-bold text-[#005bbf]">
              {complaint.id}
            </div>
            <h3 className="text-lg font-bold text-[#181c20]">
              Update Complaint Status
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-[#727785] hover:text-[#181c20] hover:bg-[#f1f4fa] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="py-4 space-y-4">
          <div className="text-xs text-[#414754]">
            <strong>Issue:</strong> {complaint.title} ({complaint.location})
          </div>

          {/* Status Selection */}
          <div>
            <label className="text-xs font-bold text-[#181c20] uppercase tracking-wider block mb-2">
              Select Current Status
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setStatus('pending')}
                className={`py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 border transition-all cursor-pointer ${
                  status === 'pending'
                    ? 'bg-[#dfe3e8] border-[#727785] text-[#181c20] ring-2 ring-[#727785]/20'
                    : 'bg-[#f7f9ff] border-[#c1c6d6] text-[#414754] hover:bg-[#ebeef4]'
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                Pending
              </button>

              <button
                type="button"
                onClick={() => setStatus('in_progress')}
                className={`py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 border transition-all cursor-pointer ${
                  status === 'in_progress'
                    ? 'bg-[#ffba45]/30 border-[#805600] text-[#805600] ring-2 ring-[#ffba45]/30'
                    : 'bg-[#f7f9ff] border-[#c1c6d6] text-[#414754] hover:bg-[#ebeef4]'
                }`}
              >
                <RotateCw className="w-3.5 h-3.5" />
                In Progress
              </button>

              <button
                type="button"
                onClick={() => setStatus('resolved')}
                className={`py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 border transition-all cursor-pointer ${
                  status === 'resolved'
                    ? 'bg-[#86f898]/30 border-[#006e2c] text-[#006e2c] ring-2 ring-[#86f898]/30'
                    : 'bg-[#f7f9ff] border-[#c1c6d6] text-[#414754] hover:bg-[#ebeef4]'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                Resolved
              </button>
            </div>
          </div>

          {/* Assigned Technician */}
          <div>
            <label 
              htmlFor="assignedTechInput"
              className="text-xs font-bold text-[#181c20] uppercase tracking-wider block mb-1"
            >
              Assigned Specialist / Department
            </label>
            <input
              id="assignedTechInput"
              type="text"
              value={assignedTechnician}
              onChange={(e) => setAssignedTechnician(e.target.value)}
              placeholder="e.g. Media Services Team, Apex HVAC Contractors"
              className="w-full bg-[#f7f9ff] text-sm text-[#181c20] placeholder:text-[#727785] border border-[#c1c6d6] rounded-lg px-3 py-2 focus:outline-none focus:border-[#005bbf] focus:ring-2 focus:ring-[#005bbf]/15 transition-all"
            />
          </div>

          {/* Note / Action comment */}
          <div>
            <label 
              htmlFor="statusNoteInput"
              className="text-xs font-bold text-[#181c20] uppercase tracking-wider block mb-1"
            >
              Action Summary / Work Progress Note
            </label>
            <textarea
              id="statusNoteInput"
              rows={3}
              value={progressNote}
              onChange={(e) => setProgressNote(e.target.value)}
              placeholder="e.g., Replacement part ordered; technician dispatched to room 302."
              className="w-full bg-[#f7f9ff] text-sm text-[#181c20] placeholder:text-[#727785] border border-[#c1c6d6] rounded-lg px-3 py-2 focus:outline-none focus:border-[#005bbf] focus:ring-2 focus:ring-[#005bbf]/15 transition-all"
            />
          </div>

          {/* Buttons */}
          <div className="pt-3 border-t border-[#ebeef4] flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="text-xs font-semibold text-[#414754] hover:text-[#181c20] px-4 py-2 rounded-lg hover:bg-[#f1f4fa] transition-colors"
            >
              Cancel
            </button>
            <button
              id="save-status-update-btn"
              type="submit"
              className="bg-[#005bbf] text-white text-xs font-bold px-5 py-2 rounded-lg hover:bg-[#004493] transition-colors flex items-center gap-1.5 shadow-level-1"
            >
              <Save className="w-3.5 h-3.5" />
              Save Update
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
