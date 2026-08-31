import React from 'react';
import { PlusCircle, Target, ArrowRight } from 'lucide-react';
import { Complaint, NavTab } from '../types';
import { StatusBadge } from './StatusBadge';
import { CategoryIcon } from './CategoryIcon';

interface HomeScreenProps {
  complaints: Complaint[];
  onNavigate: (tab: NavTab) => void;
  onSelectComplaint: (complaint: Complaint) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  complaints,
  onNavigate,
  onSelectComplaint
}) => {
  // Take top 3 recent complaints
  const recentActivity = complaints.slice(0, 3);

  return (
    <div id="home-screen-container" className="space-y-12 animate-in fade-in duration-200">
      {/* Hero Section */}
      <section 
        id="home-hero-section"
        className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
      >
        <div className="col-span-1 md:col-span-8 flex flex-col justify-center">
          <h1 className="text-3xl md:text-[34px] font-bold text-[#181c20] leading-tight tracking-tight mb-4">
            Report, Track, and Resolve Campus Issues.
          </h1>
          <p className="text-base text-[#414754] leading-relaxed mb-7 max-w-2xl">
            Welcome to the official reporting portal. Whether it's broken classroom furniture, air conditioning faults, or maintenance concerns in the library, your reports help us maintain a safe and functional learning environment. Submit an issue easily and track its resolution progress in real-time.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              id="hero-report-issue-btn"
              onClick={() => onNavigate('report-issue')}
              className="bg-[#005bbf] text-white font-bold px-6 py-3 rounded-lg hover:bg-[#004493] shadow-level-1 hover:shadow-level-2 transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-[0.99]"
            >
              <PlusCircle className="w-5 h-5" />
              Report an Issue
            </button>
            <button
              id="hero-track-complaints-btn"
              onClick={() => onNavigate('my-complaints')}
              className="border border-[#005bbf] text-[#005bbf] bg-transparent font-bold px-6 py-3 rounded-lg hover:bg-[#d8e2ff]/50 transition-colors flex items-center justify-center gap-2 cursor-pointer active:scale-[0.99]"
            >
              <Target className="w-5 h-5" />
              Track My Complaints
            </button>
          </div>
        </div>

        {/* Hero Image Card */}
        <div className="col-span-1 md:col-span-4 hidden md:flex items-center justify-center relative min-h-[290px] h-[310px] rounded-xl overflow-hidden shadow-level-1 border border-[#c1c6d6]/60 bg-[#ebeef4]">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDoHz4ICYNomP4oWQSbhSS5nT3T_DdcMcwOuvWYUajkgbITpb253kqVqyUwOg_g5PKOllbmhEMRpvKPp8Sq57AdHukX2XxbLuAHqPgE706b8pZmsD8sKrPZTN2hEJpYBNZWhaz_noiObGvLkSzLuJyprheiJU_rjOMi002-y9PyCfvoplXTgENCLTM9SFyx_UixGa3sCCzZ5zHALy9Ltrsy4zWV0BUC7WtWcRYdgWuBLgnBGQDySVp1"
            alt="Modern, bright and clean campus hallway"
            className="w-full h-full object-cover rounded-xl"
            referrerPolicy="no-referrer"
          />
        </div>
      </section>

      {/* Recent Activity Dashboard */}
      <section id="recent-activity-section">
        <div className="flex justify-between items-center border-b border-[#c1c6d6]/60 pb-3 mb-6">
          <h2 className="text-xl font-bold text-[#181c20]">Recent Activity</h2>
          <button
            id="view-all-activity-btn"
            onClick={() => onNavigate('all-reports')}
            className="text-[#005bbf] hover:underline text-sm font-semibold flex items-center gap-1 cursor-pointer transition-colors"
          >
            View All <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Bento Grid style for cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recentActivity.map((complaint) => (
            <article
              key={complaint.id}
              id={`recent-card-${complaint.id.replace('#', '')}`}
              onClick={() => onSelectComplaint(complaint)}
              className="bg-white rounded-2xl p-6 shadow-level-1 hover:shadow-level-2 transition-all border border-[#c1c6d6]/50 flex flex-col h-full cursor-pointer group hover:border-[#005bbf]/40"
            >
              <div className="flex justify-between items-start mb-3.5">
                <StatusBadge status={complaint.status} />
                <span className="text-xs text-[#727785] font-medium">{complaint.updatedAt}</span>
              </div>

              <h3 className="text-base font-semibold text-[#181c20] mb-1.5 group-hover:text-[#005bbf] transition-colors line-clamp-1">
                {complaint.title}
              </h3>

              <p className="text-sm text-[#414754] flex-grow mb-5 line-clamp-2 leading-relaxed">
                {complaint.description}
              </p>

              <div className="flex items-center gap-2 mt-auto pt-3.5 border-t border-[#ebeef4] text-xs text-[#414754]">
                <CategoryIcon 
                  category={complaint.category} 
                  iconName={complaint.iconName} 
                  className="w-4 h-4 text-[#727785]"
                />
                <span className="font-medium text-[#414754]">
                  {complaint.categoryLabel}
                </span>
                <span className="ml-auto text-[11px] text-[#727785] font-mono">
                  {complaint.id}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
