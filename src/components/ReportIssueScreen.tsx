import React, { useState } from 'react';
import { Send, CheckCircle2, ChevronDown } from 'lucide-react';
import { Complaint, IssueCategory, NavTab } from '../types';

interface ReportIssueScreenProps {
  currentUser: { name: string; grade: string };
  onSubmitReport: (newReport: Omit<Complaint, 'id' | 'createdAt' | 'updatedAt' | 'timeline'>) => Complaint;
  onNavigate: (tab: NavTab) => void;
}

export const ReportIssueScreen: React.FC<ReportIssueScreenProps> = ({
  currentUser,
  onSubmitReport,
  onNavigate
}) => {
  const [studentName, setStudentName] = useState(currentUser.name);
  const [studentClass, setStudentClass] = useState(currentUser.grade);
  const [category, setCategory] = useState<IssueCategory | ''>('');
  const [location, setLocation] = useState('');
  const [issueTitle, setIssueTitle] = useState('');
  const [issueDescription, setIssueDescription] = useState('');
  
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [lastSubmittedId, setLastSubmittedId] = useState<string>('');

  const categoryMap: Record<IssueCategory, { label: string; icon: string }> = {
    classroom: { label: 'Classroom Environment', icon: 'videocam' },
    furniture: { label: 'Furniture / Equipment', icon: 'chair' },
    maintenance: { label: 'Facility Maintenance', icon: 'water_drop' },
    it: { label: 'IT Support', icon: 'cable' },
    student_services: { label: 'Student Services', icon: 'restaurant' },
    other: { label: 'Other', icon: 'cleaning_services' }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!category || !issueTitle.trim() || !issueDescription.trim()) {
      return;
    }

    const catInfo = categoryMap[category as IssueCategory];

    const created = onSubmitReport({
      title: issueTitle.trim(),
      description: issueDescription.trim(),
      category: category as IssueCategory,
      categoryLabel: catInfo.label,
      status: 'pending',
      studentName: studentName.trim() || currentUser.name,
      studentClass: studentClass.trim() || currentUser.grade,
      location: location.trim() || 'Main Campus',
      submittedBy: studentName.trim() || currentUser.name,
      iconName: catInfo.icon
    });

    setLastSubmittedId(created.id);
    setShowSuccessModal(true);
  };

  const handleResetForm = () => {
    setIssueTitle('');
    setIssueDescription('');
    setCategory('');
    setLocation('');
    setShowSuccessModal(false);
  };

  return (
    <div id="report-issue-screen-wrapper" className="flex items-center justify-center py-4 relative w-full">
      {/* Decorative subtle ambient backdrop */}
      <div className="absolute inset-0 pointer-events-none flex justify-center items-start opacity-30">
        <div className="w-full h-[320px] bg-gradient-to-b from-[#adc7ff]/50 to-transparent rounded-b-full blur-3xl transform -translate-y-1/3"></div>
      </div>

      {/* Centered Form Card */}
      <div 
        id="submit-report-card"
        className="bg-white w-full max-w-2xl rounded-2xl shadow-level-1 border border-[#c1c6d6]/60 p-6 md:p-10 z-10 relative"
      >
        <div className="mb-8 text-center">
          <h1 className="text-2xl md:text-3xl font-bold text-[#181c20] mb-2 tracking-tight">
            Submit a New Report
          </h1>
          <p className="text-sm md:text-base text-[#414754] max-w-lg mx-auto">
            Please provide details about the issue you are experiencing. Your submission will be routed to the appropriate department.
          </p>
        </div>

        <form id="complaintForm" onSubmit={handleSubmit} className="space-y-5">
          {/* Row 1: Name and Class */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col">
              <label 
                htmlFor="studentName"
                className="text-xs font-bold text-[#181c20] mb-1.5 uppercase tracking-wider"
              >
                Student Name
              </label>
              <input
                id="studentName"
                name="studentName"
                type="text"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="Jane Doe"
                required
                className="w-full bg-[#f7f9ff] text-sm text-[#181c20] placeholder:text-[#727785] border border-[#c1c6d6] rounded-lg px-4 py-2.5 focus:outline-none focus:border-[#005bbf] focus:ring-3 focus:ring-[#005bbf]/15 transition-all"
              />
            </div>

            <div className="flex flex-col">
              <label 
                htmlFor="studentClass"
                className="text-xs font-bold text-[#181c20] mb-1.5 uppercase tracking-wider"
              >
                Class / Grade
              </label>
              <input
                id="studentClass"
                name="studentClass"
                type="text"
                value={studentClass}
                onChange={(e) => setStudentClass(e.target.value)}
                placeholder="e.g., 10th Grade, Section B"
                required
                className="w-full bg-[#f7f9ff] text-sm text-[#181c20] placeholder:text-[#727785] border border-[#c1c6d6] rounded-lg px-4 py-2.5 focus:outline-none focus:border-[#005bbf] focus:ring-3 focus:ring-[#005bbf]/15 transition-all"
              />
            </div>
          </div>

          {/* Row 2: Category & Location */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col">
              <label 
                htmlFor="issueCategory"
                className="text-xs font-bold text-[#181c20] mb-1.5 uppercase tracking-wider"
              >
                Category
              </label>
              <div className="relative">
                <select
                  id="issueCategory"
                  name="issueCategory"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as IssueCategory)}
                  required
                  className="appearance-none w-full bg-[#f7f9ff] text-sm text-[#181c20] border border-[#c1c6d6] rounded-lg px-4 py-2.5 focus:outline-none focus:border-[#005bbf] focus:ring-3 focus:ring-[#005bbf]/15 transition-all cursor-pointer pr-10"
                >
                  <option value="" disabled>Select an issue category</option>
                  <option value="classroom">Classroom Environment</option>
                  <option value="furniture">Furniture / Equipment</option>
                  <option value="maintenance">Facility Maintenance</option>
                  <option value="it">IT Support</option>
                  <option value="student_services">Student Services</option>
                  <option value="other">Other</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3.5 text-[#414754]">
                  <ChevronDown className="w-4 h-4" />
                </div>
              </div>
            </div>

            <div className="flex flex-col">
              <label 
                htmlFor="issueLocation"
                className="text-xs font-bold text-[#181c20] mb-1.5 uppercase tracking-wider"
              >
                Specific Location
              </label>
              <input
                id="issueLocation"
                name="issueLocation"
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g., Room 302, Library 2nd Floor"
                className="w-full bg-[#f7f9ff] text-sm text-[#181c20] placeholder:text-[#727785] border border-[#c1c6d6] rounded-lg px-4 py-2.5 focus:outline-none focus:border-[#005bbf] focus:ring-3 focus:ring-[#005bbf]/15 transition-all"
              />
            </div>
          </div>

          {/* Row 3: Title */}
          <div className="flex flex-col">
            <label 
              htmlFor="issueTitle"
              className="text-xs font-bold text-[#181c20] mb-1.5 uppercase tracking-wider"
            >
              Issue Title
            </label>
            <input
              id="issueTitle"
              name="issueTitle"
              type="text"
              value={issueTitle}
              onChange={(e) => setIssueTitle(e.target.value)}
              placeholder="Brief summary of the problem"
              required
              className="w-full bg-[#f7f9ff] text-sm text-[#181c20] placeholder:text-[#727785] border border-[#c1c6d6] rounded-lg px-4 py-2.5 focus:outline-none focus:border-[#005bbf] focus:ring-3 focus:ring-[#005bbf]/15 transition-all"
            />
          </div>

          {/* Row 4: Description */}
          <div className="flex flex-col">
            <label 
              htmlFor="issueDescription"
              className="text-xs font-bold text-[#181c20] mb-1.5 uppercase tracking-wider"
            >
              Detailed Description
            </label>
            <textarea
              id="issueDescription"
              name="issueDescription"
              rows={4}
              value={issueDescription}
              onChange={(e) => setIssueDescription(e.target.value)}
              placeholder="Please describe the issue in detail, including specific locations or times if applicable."
              required
              className="w-full bg-[#f7f9ff] text-sm text-[#181c20] placeholder:text-[#727785] border border-[#c1c6d6] rounded-lg px-4 py-2.5 focus:outline-none focus:border-[#005bbf] focus:ring-3 focus:ring-[#005bbf]/15 transition-all resize-y"
            />
          </div>

          {/* Actions */}
          <div className="pt-3 flex flex-col sm:flex-row justify-end items-center gap-3">
            <button
              id="cancel-report-btn"
              type="button"
              onClick={() => onNavigate('home')}
              className="w-full sm:w-auto text-sm font-semibold text-[#414754] hover:text-[#181c20] px-5 py-2.5 rounded-full transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              id="submit-report-btn"
              type="submit"
              className="w-full sm:w-auto bg-[#005bbf] text-white text-sm font-bold px-7 py-2.5 rounded-full shadow-level-1 hover:shadow-level-2 hover:bg-[#004493] active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              Submit Report
              <Send className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>

      {/* Success Modal Overlay */}
      {showSuccessModal && (
        <div 
          id="successOverlay"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity animate-in fade-in"
            onClick={() => setShowSuccessModal(false)}
          />

          {/* Modal Content */}
          <div 
            id="successModal"
            className="bg-white w-full max-w-md rounded-3xl shadow-level-2 border border-[#c1c6d6]/60 p-8 relative z-10 flex flex-col items-center text-center animate-in zoom-in-95 duration-200"
          >
            <div className="w-16 h-16 bg-[#86f898]/30 rounded-full flex items-center justify-center mb-5 text-[#00722f]">
              <CheckCircle2 className="w-9 h-9 stroke-[2.5]" />
            </div>

            <h2 className="text-xl font-bold text-[#181c20] mb-2">
              Report Submitted Successfully
            </h2>

            <div className="inline-block bg-[#f1f4fa] text-[#005bbf] text-xs font-mono font-bold px-3 py-1 rounded-full mb-3">
              Reference: {lastSubmittedId}
            </div>

            <p className="text-sm text-[#414754] mb-6 leading-relaxed">
              Thank you for bringing this to our attention. Your report has been securely logged and sent to the administration team for review.
            </p>

            <div className="w-full space-y-2.5">
              <button
                id="return-to-dashboard-btn"
                type="button"
                onClick={() => {
                  setShowSuccessModal(false);
                  onNavigate('dashboard');
                }}
                className="w-full bg-[#005bbf] text-white text-sm font-bold py-2.5 px-5 rounded-full hover:bg-[#004493] transition-colors shadow-level-1 cursor-pointer"
              >
                Return to Dashboard
              </button>

              <button
                id="submit-another-btn"
                type="button"
                onClick={handleResetForm}
                className="w-full border border-[#c1c6d6] text-[#005bbf] text-sm font-bold py-2.5 px-5 rounded-full hover:bg-[#f1f4fa] transition-colors cursor-pointer"
              >
                Submit Another Report
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
