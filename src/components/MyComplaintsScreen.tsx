import React, { useState } from 'react';
import { 
  Search, 
  ChevronDown, 
  ArrowRight, 
  CheckCircle2, 
  Clock, 
  RotateCw, 
  PlusCircle,
  Inbox
} from 'lucide-react';
import { Complaint, ComplaintStatus, NavTab } from '../types';
import { StatusBadge } from './StatusBadge';

interface MyComplaintsScreenProps {
  complaints: Complaint[];
  onSelectComplaint: (complaint: Complaint) => void;
  onNavigate: (tab: NavTab) => void;
  currentUserName: string;
}

export const MyComplaintsScreen: React.FC<MyComplaintsScreenProps> = ({
  complaints,
  onSelectComplaint,
  onNavigate,
  currentUserName
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | ComplaintStatus>('all');

  // Filter complaints
  const filtered = complaints.filter((c) => {
    // Search match
    const matchesSearch = 
      c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.categoryLabel.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.id.toLowerCase().includes(searchTerm.toLowerCase());

    // Status match
    const matchesStatus = statusFilter === 'all' || c.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div id="my-complaints-screen-container" className="space-y-8 animate-in fade-in duration-200">
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-[#181c20] tracking-tight mb-1">
            My Complaints
          </h1>
          <p className="text-sm md:text-base text-[#414754]">
            Track the status of your reported issues.
          </p>
        </div>

        {/* Search & Filter Bar */}
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          {/* Search Input */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#727785]" />
            <input
              id="search-my-complaints"
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search complaints..."
              className="w-full pl-9 pr-3 py-2 rounded-lg border border-[#c1c6d6] bg-[#f7f9ff] text-sm text-[#181c20] placeholder:text-[#727785] focus:outline-none focus:border-[#005bbf] focus:ring-2 focus:ring-[#005bbf]/15 transition-all"
            />
          </div>

          {/* Status Dropdown */}
          <div className="relative w-full sm:w-auto">
            <select
              id="filter-status-select"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'all' | ComplaintStatus)}
              className="w-full sm:w-auto px-4 py-2 rounded-lg border border-[#c1c6d6] bg-[#f7f9ff] text-sm text-[#181c20] focus:outline-none focus:border-[#005bbf] focus:ring-2 focus:ring-[#005bbf]/15 transition-all appearance-none pr-9 cursor-pointer font-medium"
            >
              <option value="all">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="in_progress">In Progress</option>
              <option value="resolved">Resolved</option>
            </select>
            <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#727785]">
              <ChevronDown className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>

      {/* Complaints List Cards Layout */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <div
              key={item.id}
              id={`complaint-card-${item.id.replace('#', '')}`}
              onClick={() => onSelectComplaint(item)}
              className="bg-white rounded-2xl p-6 shadow-level-1 hover:shadow-level-2 transition-all duration-250 border border-[#c1c6d6]/60 hover:border-[#005bbf]/40 flex flex-col cursor-pointer group"
            >
              {/* Card Top: Status & Date */}
              <div className="flex justify-between items-start mb-4">
                <StatusBadge status={item.status} />
                <span className="text-xs text-[#727785] font-medium">{item.createdAt}</span>
              </div>

              {/* Title & Category Tag */}
              <h3 className="text-base font-semibold text-[#181c20] mb-1.5 group-hover:text-[#005bbf] transition-colors line-clamp-1">
                {item.title}
              </h3>
              <p className="text-xs font-bold text-[#727785] uppercase tracking-wider mb-auto">
                {item.categoryLabel}
              </p>

              {/* Footer update info */}
              <div className="mt-6 pt-3.5 border-t border-[#ebeef4] flex justify-between items-center text-xs text-[#414754]">
                <span className="flex items-center gap-1.5 font-medium">
                  {item.status === 'resolved' ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#006e2c]" />
                      <span>{item.resolvedAt ? `Resolved on ${item.resolvedAt}` : 'Resolved'}</span>
                    </>
                  ) : item.status === 'in_progress' ? (
                    <>
                      <RotateCw className="w-3.5 h-3.5 text-[#805600]" />
                      <span>{item.updatedAt.startsWith('Last updated') ? item.updatedAt : `Last updated ${item.updatedAt}`}</span>
                    </>
                  ) : (
                    <>
                      <Clock className="w-3.5 h-3.5 text-[#727785]" />
                      <span>{item.updatedAt === 'Just now' ? 'Just now' : 'Awaiting review'}</span>
                    </>
                  )}
                </span>
                <ArrowRight className="w-4 h-4 text-[#727785] group-hover:text-[#005bbf] group-hover:translate-x-0.5 transition-all" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl p-12 border border-[#c1c6d6]/60 text-center shadow-level-1 flex flex-col items-center">
          <div className="w-14 h-14 bg-[#f1f4fa] rounded-full flex items-center justify-center text-[#727785] mb-3">
            <Inbox className="w-7 h-7" />
          </div>
          <h3 className="text-lg font-bold text-[#181c20] mb-1">No complaints found</h3>
          <p className="text-sm text-[#414754] max-w-sm mb-6">
            {searchTerm || statusFilter !== 'all' 
              ? 'No matching complaints match your current search and filter criteria.'
              : "You haven't submitted any complaints yet. Notice something broken or needing attention?"}
          </p>
          <button
            id="empty-state-report-btn"
            onClick={() => onNavigate('report-issue')}
            className="bg-[#005bbf] text-white font-semibold text-sm px-5 py-2.5 rounded-lg hover:bg-[#004493] transition-colors flex items-center gap-2"
          >
            <PlusCircle className="w-4 h-4" />
            Submit New Report
          </button>
        </div>
      )}
    </div>
  );
};
