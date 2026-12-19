import { Download, Receipt, Building2, User, CreditCard, Calendar, Hash } from 'lucide-react';
import logo from '../../imports/image-1.png';
import { GlassDialog, glassPanel, glassPrimary } from './glass-ui';

interface ReceiptModalProps {
  isOpen: boolean;
  onClose: () => void;
  studentName: string;
  internshipTitle: string;
  company: string;
  paymentAmount: string;
  paymentDate: string;
  duration: string;
}

export function ReceiptModal({
  isOpen,
  onClose,
  studentName,
  internshipTitle,
  company,
  paymentAmount,
  paymentDate,
  duration
}: ReceiptModalProps) {
  if (!isOpen) return null;

  const handleDownload = () => {
    alert('Receipt download started! (In a real app, this would generate and download a PDF)');
  };

  const receiptNumber = `RCP-${new Date(paymentDate).getFullYear()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
  const transactionId = `TXN${Math.random().toString(36).substr(2, 12).toUpperCase()}`;

  return (
    <GlassDialog title="Payment Receipt" onClose={onClose} action={
      <button type="button" onClick={handleDownload} className={glassPrimary}><Download aria-hidden="true" className="size-4" /> Download PDF</button>
    }>
        <div className="p-3 sm:p-8">
          {/* Receipt Design */}
          <div className={`${glassPanel} overflow-hidden`}>
            {/* Header */}
            <div className="border-b border-white/75 bg-nest-patina bg-linear-to-br from-[#387666] to-[#14483d] p-4 text-white sm:p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-white rounded-lg p-2">
                  <img src={logo} alt="SkillNest Logo" className="h-10" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold">Payment Receipt</h2>
                  <p className="text-green-100 text-sm">SkillNest Platform</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-green-200 mb-1">Receipt Number</p>
                  <p className="font-mono font-semibold">{receiptNumber}</p>
                </div>
                <div>
                  <p className="text-green-200 mb-1">Payment Date</p>
                  <p className="font-semibold">
                    {new Date(paymentDate).toLocaleDateString('en-GB', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric'
                    })}
                  </p>
                </div>
              </div>
            </div>

            {/* Body */}
            <div className="p-6 space-y-6">
              {/* Payment To */}
              <div className="border-b pb-4">
                <div className="flex items-center gap-2 text-gray-600 mb-3">
                  <User className="w-5 h-5" />
                  <p className="font-semibold">Payment To</p>
                </div>
                <p className="text-xl font-bold text-gray-900">{studentName}</p>
              </div>

              {/* Payment From */}
              <div className="border-b pb-4">
                <div className="flex items-center gap-2 text-gray-600 mb-3">
                  <Building2 className="w-5 h-5" />
                  <p className="font-semibold">Payment From</p>
                </div>
                <p className="text-lg font-semibold text-gray-900">{company}</p>
              </div>

              {/* Payment Details */}
              <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                <p className="font-semibold text-gray-700 mb-3">Payment Details</p>

                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Service</span>
                  <span className="font-medium">{internshipTitle}</span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Duration</span>
                  <span className="font-medium">{duration}</span>
                </div>

                <div className="flex justify-between items-center pt-2 border-t border-gray-300">
                  <span className="text-gray-600">Payment Method</span>
                  <span className="font-medium">Bank Transfer</span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Status</span>
                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                    <CreditCard className="w-4 h-4" />
                    Paid
                  </span>
                </div>
              </div>

              {/* Amount */}
              <div className="bg-green-50 border-2 border-green-200 rounded-lg p-6">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold text-gray-700">Total Amount Paid</span>
                  <span className="text-3xl font-bold text-green-700">{paymentAmount}</span>
                </div>
              </div>

              {/* Transaction Details */}
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-gray-600">
                  <Hash className="w-4 h-4" />
                  <span>Transaction ID:</span>
                  <span className="font-mono font-medium text-gray-900">{transactionId}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Calendar className="w-4 h-4" />
                  <span>Issued on:</span>
                  <span className="font-medium text-gray-900">
                    {new Date(paymentDate).toLocaleDateString('en-GB', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </span>
                </div>
              </div>

              {/* Footer Note */}
              <div className="border-t pt-4 mt-6">
                <p className="text-xs text-gray-500 text-center">
                  This is a computer-generated receipt and does not require a physical signature.
                  <br />
                  For any queries, please contact:
                  <br />
                  <span className="font-medium text-gray-700">NIRAJ PATIL</span>
                  <br />
                  📧 patilns2809@gmail.com | 📱 +91 9270445710
                </p>
              </div>
            </div>
          </div>
        </div>
    </GlassDialog>
  );
}
