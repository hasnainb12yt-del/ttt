import React from 'react';

interface FooterProps {
  onOpenInfoModal: (title: string, content: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenInfoModal }) => {
  const openInfo = (title: string, content: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    onOpenInfoModal(title, content);
  };

  return (
    <footer 
      id="portal-footer"
      className="bg-[#ebeef4] w-full border-t border-[#c1c6d6]/70 mt-auto text-xs text-[#414754]"
    >
      <div className="w-full px-6 md:px-12 py-8 flex flex-col md:flex-row justify-between items-center max-w-[1200px] mx-auto gap-4">
        {/* Copyright */}
        <div className="font-bold text-[#181c20] text-center md:text-left">
          © 2024 School Administration. Professional Modernism Design System.
        </div>

        {/* Links */}
        <nav className="flex flex-wrap justify-center gap-6">
          <a
            id="footer-link-support"
            href="#support"
            onClick={openInfo(
              'Contact Support',
              'For immediate urgent hazards, call Campus Operations hotline at (555) 019-4820 or email support@school-district.edu. Standard tickets submitted through this portal are triaged in under 2 hours during school operational hours.'
            )}
            className="hover:underline hover:text-[#005bbf] transition-colors text-sm"
          >
            Contact Support
          </a>
          <a
            id="footer-link-privacy"
            href="#privacy"
            onClick={openInfo(
              'Privacy Policy',
              'Student submissions are securely stored for facility and maintenance tracking. Reporter names can be kept anonymous if requested, and data is only accessible by accredited school facilities coordinators.'
            )}
            className="hover:underline hover:text-[#005bbf] transition-colors text-sm"
          >
            Privacy Policy
          </a>
          <a
            id="footer-link-guidelines"
            href="#guidelines"
            onClick={openInfo(
              'School Guidelines',
              'Please submit accurate, respectful descriptions of campus infrastructure and classroom issues. Emergency situations (such as fire, gas leaks, or medical needs) should be reported directly to campus emergency services immediately.'
            )}
            className="hover:underline hover:text-[#005bbf] transition-colors text-sm"
          >
            School Guidelines
          </a>
          <a
            id="footer-link-terms"
            href="#terms"
            onClick={openInfo(
              'Terms of Service',
              'By utilizing the School Complaint Portal, staff and students agree to follow campus digital citizenship codes and facilitate timely maintenance workflows.'
            )}
            className="hover:underline hover:text-[#005bbf] transition-colors text-sm"
          >
            Terms of Service
          </a>
        </nav>
      </div>
    </footer>
  );
};
