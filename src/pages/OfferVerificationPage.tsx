import React from 'react';
import { PageId } from '../types';
import { OfferLetterVerification } from '../components/OfferLetterVerification';
import { ShieldCheck, HelpCircle, FileCheck, PhoneCall, Mail } from 'lucide-react';
import { COMPANY_DETAILS } from '../data/companyData';

interface OfferVerificationPageProps {
  onNavigate: (page: PageId) => void;
  onOpenInquiry?: (serviceType?: 'nanny' | 'caregiver' | 'applicant') => void;
}

export const OfferVerificationPage: React.FC<OfferVerificationPageProps> = ({
  onNavigate,
  onOpenInquiry,
}) => {
  return (
    <div className="py-12 sm:py-16 space-y-16">
      {/* Top Banner / Verification Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#174C4B] bg-[#DDE8DD] px-3.5 py-1.5 rounded-full mb-4">
            <ShieldCheck className="w-4 h-4 text-[#174C4B]" />
            <span>Official Credential Registry</span>
            <span>·</span>
            <span>Employment & Offer Authentication</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#174C4B] tracking-tight leading-tight">
            Verify Offer Letter & Placement Records.
          </h1>

          <p className="mt-4 text-base sm:text-lg text-[#292E2C]/80 leading-relaxed">
            Welcome to the centralized document authentication portal. Candidates, prospective caregivers, immigration consultants, and partner institutions can securely inspect and confirm the authenticity of official employment offers.
          </p>
        </div>
      </section>

      {/* Main Verification Component */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <OfferLetterVerification showTitleHeader={false} />
      </section>

      {/* FAQ / Verification Trust Guidelines */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#FAF8F3] rounded-3xl border border-[#174C4B]/15 p-8 sm:p-12 space-y-8">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[#DDE8DD] text-[#174C4B]">
              <HelpCircle className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-serif text-2xl text-[#174C4B]">
                Frequently Asked Verification Questions
              </h3>
              <p className="text-sm text-[#292E2C]/70">
                Understanding your offer letter reference and authentication standards
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
            <div className="space-y-2">
              <h4 className="font-semibold text-base text-[#174C4B] flex items-center gap-2">
                <FileCheck className="w-4 h-4 text-[#E58C78]" />
                Where do I locate my Offer Reference Number?
              </h4>
              <p className="text-sm text-[#292E2C]/80 leading-relaxed">
                Your reference number is listed prominently in the header of your letter or placement notification email, formatted as <code className="font-mono bg-white px-1.5 py-0.5 rounded border border-slate-200">OFF-YYYY-XXXXXX</code> (e.g., <code className="font-mono bg-white px-1.5 py-0.5 rounded border border-slate-200">OFF-2026-CZY9LD</code>).
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="font-semibold text-base text-[#174C4B] flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#E58C78]" />
                Is this an official IRCC / LMIA verification?
              </h4>
              <p className="text-sm text-[#292E2C]/80 leading-relaxed">
                This verification verifies that the candidate’s employment offer letter was officially generated, recorded, and approved by the issuing agency or employer, safeguarding against unauthorized copies or fraudulent notices.
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="font-semibold text-base text-[#174C4B] flex items-center gap-2">
                <PhoneCall className="w-4 h-4 text-[#E58C78]" />
                What if my reference is not found?
              </h4>
              <p className="text-sm text-[#292E2C]/80 leading-relaxed">
                Check that you have copied the full reference code without extra characters. If your document was recently issued within the last hour, allow a short window for ledger synchronization, or contact placement support.
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="font-semibold text-base text-[#174C4B] flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#E58C78]" />
                Need direct human verification?
              </h4>
              <p className="text-sm text-[#292E2C]/80 leading-relaxed">
                Embassy officers, visa consultants, or candidates needing direct written confirmation can contact our placement office directly at{' '}
                <a href={`mailto:${COMPANY_DETAILS.email}`} className="text-[#174C4B] font-semibold underline">
                  {COMPANY_DETAILS.email}
                </a>{' '}
                or call{' '}
                <a href={`tel:${COMPANY_DETAILS.phone}`} className="text-[#174C4B] font-semibold underline">
                  {COMPANY_DETAILS.phoneDisplay}
                </a>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
