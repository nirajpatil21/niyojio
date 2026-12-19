import { Download, Award } from 'lucide-react';
import logo from '../../imports/image-1.png';
import { GlassDialog, glassPanel, glassPrimary } from './glass-ui';

interface CertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
  studentName: string;
  internshipTitle: string;
  company: string;
  completedDate: string;
  duration: string;
}

export function CertificateModal({
  isOpen,
  onClose,
  studentName,
  internshipTitle,
  company,
  completedDate,
  duration
}: CertificateModalProps) {
  if (!isOpen) return null;

  const handleDownload = () => {
    alert('Certificate download started! (In a real app, this would generate and download a PDF)');
  };

  return (
    <GlassDialog title="Internship Completion Certificate" onClose={onClose} wide action={
      <button type="button" onClick={handleDownload} className={glassPrimary}><Download aria-hidden="true" className="size-4" /> Download PDF</button>
    }>
        <div className="p-3 sm:p-8">
          {/* Certificate Design */}
          <div className={`${glassPanel} relative p-5 sm:p-8`}>
            {/* Decorative corners */}
            <div className="absolute top-4 left-4 w-12 h-12 border-t-4 border-l-4 border-yellow-500"></div>
            <div className="absolute top-4 right-4 w-12 h-12 border-t-4 border-r-4 border-yellow-500"></div>
            <div className="absolute bottom-4 left-4 w-12 h-12 border-b-4 border-l-4 border-yellow-500"></div>
            <div className="absolute bottom-4 right-4 w-12 h-12 border-b-4 border-r-4 border-yellow-500"></div>

            <div className="text-center space-y-6 py-8">
              {/* Logo */}
              <div className="flex justify-center">
                <img src={logo} alt="SkillNest Logo" className="h-20" />
              </div>

              {/* Title */}
              <div>
                <h1 className="mb-2 font-display text-2xl font-extrabold text-nest-plum sm:text-4xl">Certificate of Completion</h1>
                <p className="text-gray-600">SkillNest Platform</p>
              </div>

              {/* Divider */}
              <div className="flex items-center justify-center gap-4">
                <div className="h-px bg-gradient-to-r from-transparent via-blue-400 to-transparent w-32"></div>
                <Award className="w-6 h-6 text-yellow-500" />
                <div className="h-px bg-gradient-to-r from-transparent via-blue-400 to-transparent w-32"></div>
              </div>

              {/* Content */}
              <div className="space-y-6 py-4">
                <p className="text-lg text-gray-700">This is to certify that</p>

                <p className="text-3xl font-bold text-blue-900 border-b-2 border-blue-300 pb-2 inline-block px-8">
                  {studentName}
                </p>

                <p className="text-lg text-gray-700">
                  has successfully completed the micro-internship program
                </p>

                <p className="text-2xl font-semibold text-blue-800">
                  {internshipTitle}
                </p>

                <p className="text-lg text-gray-700">
                  at <span className="font-semibold text-blue-900">{company}</span>
                </p>

                <p className="text-gray-600">
                  Duration: {duration}
                </p>

                <p className="text-gray-600">
                  Completed on: {new Date(completedDate).toLocaleDateString('en-GB', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric'
                  })}
                </p>
              </div>

              {/* Signatures */}
              <div className="grid grid-cols-2 gap-8 pt-12 max-w-2xl mx-auto">
                <div className="text-center">
                  <div className="border-t-2 border-gray-400 pt-2">
                    <p className="font-semibold">Company Representative</p>
                    <p className="text-sm text-gray-600">{company}</p>
                  </div>
                </div>
                <div className="text-center">
                  <div className="border-t-2 border-gray-400 pt-2">
                    <p className="font-semibold">Platform Director</p>
                    <p className="text-sm text-gray-600">SkillNest</p>
                  </div>
                </div>
              </div>

              {/* Certificate ID and Contact */}
              <div className="pt-8 space-y-2">
                <p className="text-xs text-gray-500">
                  Certificate ID: MI-{new Date(completedDate).getFullYear()}-{Math.random().toString(36).substr(2, 9).toUpperCase()}
                </p>
                <div className="text-xs text-gray-500 border-t pt-2 mt-2">
                  <p>For verification and queries, contact:</p>
                  <p className="font-medium text-gray-700">NIRAJ PATIL</p>
                  <p>📧 patilns2809@gmail.com | 📱 +91 9270445710</p>
                </div>
              </div>
            </div>
          </div>
        </div>
    </GlassDialog>
  );
}
