import React, { useState, useMemo } from 'react';
import { 
  Download, 
  Search, 
  Clock, 
  Wrench, 
  CheckCircle2, 
  TrendingUp, 
  ChevronLeft, 
  ChevronRight,
  Filter,
  Eye,
  SlidersHorizontal,
  FileSpreadsheet
} from 'lucide-react';
import { Complaint, ComplaintStatus, NavTab } from '../types';
import { StatusBadge } from './StatusBadge';
import { CategoryIcon } from './CategoryIcon';

interface DashboardScreenProps {
  complaints: Complaint[];
  onSelectComplaint: (complaint: Complaint) => void;
  onOpenUpdateModal: (complaint: Complaint) => void;
  onNavigate: (tab: NavTab) => void;
}

export const DashboardScreen: React.FC<DashboardScreenProps> = ({
  complaints,
  onSelectComplaint,
  onOpenUpdateModal,
  onNavigate
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<'all' | ComplaintStatus>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Stat counts
  const pendingCount = useMemo(() => complaints.filter(c => c.status === 'pending').length, [complaints]);
  const progressCount = useMemo(() => complaints.filter(c => c.status === 'in_progress').length, [complaints]);
  const resolvedCount = useMemo(() => complaints.filter(c => c.status === 'resolved').length, [complaints]);
  const totalCount = complaints.length;

  // Filtered list
  const filteredComplaints = useMemo(() => {
    return complaints.filter((item) => {
      const matchSearch = 
        item.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.submittedBy.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.categoryLabel.toLowerCase().includes(searchTerm.toLowerCase());

      const matchStatus = selectedStatus === 'all' || item.status === selectedStatus;

      return matchSearch && matchStatus;
    });
  }, [complaints, searchTerm, selectedStatus]);

  // Pagination calculation
  const totalPages = Math.max(1, Math.ceil(filteredComplaints.length / itemsPerPage));
  const paginatedComplaints = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredComplaints.slice(start, start + itemsPerPage);
  }, [filteredComplaints, currentPage, itemsPerPage]);

  const handleExportCSV = () => {
    const headers = ['ID', 'Title', 'Category', 'Location', 'Submitted By', 'Status', 'Date Reported', 'Assigned To'];
    const rows = complaints.map(c => [
      c.id,
      `"${c.title.replace(/"/g, '""')}"`,
      `"${c.categoryLabel}"`,
      `"${c.location}"`,
      `"${c.submittedBy}"`,
      c.status,
      `"${c.createdAt}"`,
      `"${c.assignedTechnician || 'Unassigned'}"`
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Campus_Complaint_Report_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div id="dashboard-screen-container" className="space-y-8 animate-in fade-in duration-200">
      {/* Header Section */}
      <section className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-[#181c20] tracking-tight mb-1">
            Staff Review Dashboard
          </h1>
          <p className="text-sm md:text-base text-[#414754]">
            Overview and management of all reported issues across the campus.
          </p>
        </div>

        <div className="flex gap-2 w-full md:w-auto">
          <button
            id="export-report-btn"
            onClick={handleExportCSV}
            className="flex-1 md:flex-none bg-[#005bbf] text-white font-bold py-2.5 px-4 rounded-lg shadow-sm hover:shadow-md hover:bg-[#004493] transition-all flex items-center justify-center gap-2 text-sm cursor-pointer active:scale-[0.98]"
          >
            <Download className="w-4 h-4" />
            Export Report
          </button>
        </div>
      </section>

      {/* Stats Grid (Bento Style matching Screenshot 4) */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Stat Card 1: Pending */}
        <div 
          id="stat-card-pending"
          onClick={() => { setSelectedStatus('pending'); setCurrentPage(1); }}
          className="bg-white p-6 rounded-2xl shadow-level-1 border border-[#c1c6d6]/60 flex flex-col gap-2 hover:border-[#ba1a1a]/40 transition-all cursor-pointer"
        >
          <div className="flex items-center gap-2 text-[#ba1a1a]">
            <div className="p-1.5 bg-[#ffdad6] text-[#93000a] rounded-full">
              <Clock className="w-4 h-4" />
            </div>
            <span className="text-xs font-bold tracking-wider uppercase">TOTAL PENDING</span>
          </div>
          <div className="text-3xl font-bold text-[#181c20]">{pendingCount}</div>
          <div className="text-xs text-[#727785] mt-auto">+3 since yesterday</div>
        </div>

        {/* Stat Card 2: Active Maintenance */}
        <div 
          id="stat-card-maintenance"
          onClick={() => { setSelectedStatus('in_progress'); setCurrentPage(1); }}
          className="bg-white p-6 rounded-2xl shadow-level-1 border border-[#c1c6d6]/60 flex flex-col gap-2 hover:border-[#805600]/40 transition-all cursor-pointer"
        >
          <div className="flex items-center gap-2 text-[#805600]">
            <div className="p-1.5 bg-[#ffba45]/30 text-[#614000] rounded-full">
              <Wrench className="w-4 h-4" />
            </div>
            <span className="text-xs font-bold tracking-wider uppercase">ACTIVE MAINTENANCE</span>
          </div>
          <div className="text-3xl font-bold text-[#181c20]">{progressCount}</div>
          <div className="text-xs text-[#727785] mt-auto">Across 4 buildings</div>
        </div>

        {/* Stat Card 3: Resolved */}
        <div 
          id="stat-card-resolved"
          onClick={() => { setSelectedStatus('resolved'); setCurrentPage(1); }}
          className="bg-white p-6 rounded-2xl shadow-level-1 border border-[#c1c6d6]/60 flex flex-col gap-2 hover:border-[#006e2c]/40 transition-all cursor-pointer"
        >
          <div className="flex items-center gap-2 text-[#006e2c]">
            <div className="p-1.5 bg-[#86f898]/30 text-[#006e2c] rounded-full">
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <span className="text-xs font-bold tracking-wider uppercase">RESOLVED THIS WEEK</span>
          </div>
          <div className="text-3xl font-bold text-[#181c20]">{resolvedCount}</div>
          <div className="text-xs text-[#006e2c] mt-auto font-medium flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5" />
            15% increase
          </div>
        </div>
      </section>

      {/* Filters & Search Bar */}
      <section className="flex flex-col md:flex-row justify-between items-center gap-4 bg-[#f1f4fa] p-3 rounded-xl border border-[#c1c6d6]/50">
        <div className="relative w-full md:w-96">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#727785]" />
          <input
            id="dashboard-search-input"
            type="text"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="Search by ID, location, or reporter..."
            className="w-full pl-9 pr-3 py-2 rounded-lg border border-[#c1c6d6] bg-white text-sm text-[#181c20] placeholder:text-[#727785] focus:outline-none focus:border-[#005bbf] focus:ring-2 focus:ring-[#005bbf]/15 transition-all"
          />
        </div>

        {/* Filter Pills */}
        <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0 scrollbar-none">
          <button
            id="filter-pill-all"
            onClick={() => { setSelectedStatus('all'); setCurrentPage(1); }}
            className={`whitespace-nowrap px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
              selectedStatus === 'all'
                ? 'bg-[#005bbf] text-white shadow-xs'
                : 'bg-white border border-[#c1c6d6] text-[#414754] hover:bg-[#ebeef4]'
            }`}
          >
            All ({totalCount})
          </button>
          <button
            id="filter-pill-pending"
            onClick={() => { setSelectedStatus('pending'); setCurrentPage(1); }}
            className={`whitespace-nowrap px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
              selectedStatus === 'pending'
                ? 'bg-[#005bbf] text-white shadow-xs'
                : 'bg-white border border-[#c1c6d6] text-[#414754] hover:bg-[#ebeef4]'
            }`}
          >
            Pending ({pendingCount})
          </button>
          <button
            id="filter-pill-progress"
            onClick={() => { setSelectedStatus('in_progress'); setCurrentPage(1); }}
            className={`whitespace-nowrap px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
              selectedStatus === 'in_progress'
                ? 'bg-[#005bbf] text-white shadow-xs'
                : 'bg-white border border-[#c1c6d6] text-[#414754] hover:bg-[#ebeef4]'
            }`}
          >
            In Progress ({progressCount})
          </button>
          <button
            id="filter-pill-resolved"
            onClick={() => { setSelectedStatus('resolved'); setCurrentPage(1); }}
            className={`whitespace-nowrap px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
              selectedStatus === 'resolved'
                ? 'bg-[#005bbf] text-white shadow-xs'
                : 'bg-white border border-[#c1c6d6] text-[#414754] hover:bg-[#ebeef4]'
            }`}
          >
            Resolved ({resolvedCount})
          </button>
        </div>
      </section>

      {/* Data Table / List View */}
      <section className="bg-white rounded-2xl shadow-level-1 border border-[#c1c6d6]/60 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="bg-[#f1f4fa] border-b border-[#c1c6d6]/60 text-[#414754] text-xs font-bold uppercase tracking-wider">
                <th className="p-4">ID</th>
                <th className="p-4">Issue Type</th>
                <th className="p-4">Location</th>
                <th className="p-4">Submitted By</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ebeef4]">
              {paginatedComplaints.length > 0 ? (
                paginatedComplaints.map((item) => (
                  <tr
                    key={item.id}
                    id={`table-row-${item.id.replace('#', '')}`}
                    className="hover:bg-[#f7f9ff] transition-colors group cursor-pointer"
                    onClick={() => onSelectComplaint(item)}
                  >
                    {/* ID */}
                    <td className="p-4 text-sm font-semibold text-[#181c20] font-mono">
                      {item.id}
                    </td>

                    {/* Issue Type */}
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <CategoryIcon 
                          category={item.category} 
                          iconName={item.iconName} 
                          className="w-4 h-4 text-[#727785]"
                        />
                        <span className="text-sm font-medium text-[#181c20]">
                          {item.title}
                        </span>
                      </div>
                    </td>

                    {/* Location */}
                    <td className="p-4 text-sm text-[#414754]">
                      {item.location}
                    </td>

                    {/* Submitted By */}
                    <td className="p-4 text-sm text-[#414754]">
                      {item.submittedBy}
                    </td>

                    {/* Status */}
                    <td className="p-4">
                      <StatusBadge status={item.status} />
                    </td>

                    {/* Actions */}
                    <td 
                      className="p-4 text-right"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="flex justify-end gap-2 opacity-90 md:opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          id={`update-status-btn-${item.id.replace('#', '')}`}
                          onClick={() => onOpenUpdateModal(item)}
                          className="px-2.5 py-1 text-xs font-semibold border border-[#005bbf] text-[#005bbf] rounded-md hover:bg-[#005bbf] hover:text-white transition-colors cursor-pointer"
                        >
                          Update Status
                        </button>
                        <button
                          id={`view-details-btn-${item.id.replace('#', '')}`}
                          onClick={() => onSelectComplaint(item)}
                          className="px-2.5 py-1 text-xs font-semibold bg-[#ebeef4] text-[#414754] rounded-md hover:bg-[#dfe3e8] hover:text-[#181c20] transition-colors cursor-pointer"
                        >
                          View Details
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-sm text-[#727785]">
                    No reports match the selected criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination bar */}
        <div className="border-t border-[#c1c6d6]/60 p-4 flex flex-col sm:flex-row justify-between items-center bg-white gap-3">
          <span className="text-xs text-[#727785]">
            Showing {filteredComplaints.length > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0}-
            {Math.min(currentPage * itemsPerPage, filteredComplaints.length)} of {filteredComplaints.length} reports
          </span>

          <div className="flex items-center gap-1.5">
            <button
              id="prev-page-btn"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              className="p-1.5 rounded-md border border-[#c1c6d6] text-[#414754] hover:bg-[#f1f4fa] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
              <button
                key={pageNum}
                id={`page-btn-${pageNum}`}
                onClick={() => setCurrentPage(pageNum)}
                className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                  currentPage === pageNum
                    ? 'bg-[#005bbf] text-white shadow-xs'
                    : 'border border-[#c1c6d6] text-[#414754] hover:bg-[#f1f4fa]'
                }`}
              >
                {pageNum}
              </button>
            ))}

            <button
              id="next-page-btn"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              className="p-1.5 rounded-md border border-[#c1c6d6] text-[#414754] hover:bg-[#f1f4fa] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
