import React, { useState, useEffect } from 'react';
import { PageId } from '../types';
import { InquiryForm } from '../components/InquiryForm';
import { OfferLetterVerification } from '../components/OfferLetterVerification';
import { ShieldCheck, UserCheck, Briefcase, FileCheck2, Sparkles, HelpCircle } from 'lucide-react';

interface CareersPageProps {
  onNavigate: (page: PageId) => void;
  onOpenInquiry: (serviceType?: 'nanny' | 'caregiver' | 'applicant') => void;
}

export const CareersPage: React.FC<CareersPageProps> = ({ onNavigate, onOpenInquiry }) => {
  const [activeTab, setActiveTab] = useState<'verify' | 'apply'>('verify');

  // Check if hash has #check-offer or #apply
  useEffect(() => {
    if (window.location.hash === '#careers-offer' || window.location.hash === '#verify-offer') {
      setActiveTab('verify');
    }
  }, []);

  return (
    <div className="py-12 sm:py-16 space-y-16">
      
      {/* Careers Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#174C4B] bg-[#DDE8DD] px-3.5 py-1.5 rounded-full">
              <Briefcase className="w-4 h-4 text-[#174C4B]" />
              <span>Caregiver & Nanny Careers</span>
              <span>·</span>
              <span>Official Verification & Applications</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#174C4B] tracking-tight leading-tight">
              Rewarding In-Home Placements With Canadian Families.
            </h1>

            <p className="text-base sm:text-lg text-[#292E2C]/80 leading-relaxed">
              Are you an experienced, compassionate childcare provider or eldercare companion? Nannies Inc. works to connect qualified caregivers with respectful, supportive households across Canada. Already have an offer? You can authenticate and inspect your official documentation below.
            </p>

            {/* Career Action Tabs */}
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setActiveTab('verify')}
                className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl font-medium text-sm transition-all cursor-pointer shadow-xs ${
                  activeTab === 'verify'
                    ? 'bg-[#174C4B] text-white shadow-md ring-2 ring-[#174C4B]/20'
                    : 'bg-white text-[#174C4B] border border-[#174C4B]/20 hover:bg-[#DDE8DD]/40'
                }`}
              >
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Check Official Offer Letter</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('apply')}
                className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl font-medium text-sm transition-all cursor-pointer shadow-xs ${
                  activeTab === 'apply'
                    ? 'bg-[#174C4B] text-white shadow-md ring-2 ring-[#174C4B]/20'
                    : 'bg-white text-[#292E2C] border border-[#292E2C]/15 hover:bg-slate-50'
                }`}
              >
                <UserCheck className="w-4 h-4 text-[#174C4B]" />
                <span>Apply / Submit Profile</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden shadow-lg border border-[#292E2C]/10 h-72 sm:h-80 bg-white">
              <img
                src="/images/caregiver-communication.jpg"
                alt="Canadian Caregiver Professional"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent flex items-end p-6">
                <div className="bg-white/95 backdrop-blur-md rounded-xl p-3 shadow-md border border-white/40 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#DDE8DD] flex items-center justify-center text-[#174C4B] font-bold">
                    ✓
                  </div>
                  <div className="text-xs">
                    <p className="font-semibold text-[#174C4B]">Official LMIA & Direct Placements</p>
                    <p className="text-[#5F6864]">Verified Canadian household matching</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Dynamic View: Offer Verification Tab or Candidate Application Tab */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {activeTab === 'verify' && (
          <div className="space-y-8 animate-in fade-in duration-300">
            {/* Context callout above the verification component */}
            <div className="bg-gradient-to-r from-emerald-900/5 to-teal-900/5 border border-emerald-800/15 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-800">
                  <FileCheck2 className="w-4 h-4 text-emerald-700" />
                  <span>Candidate Document Portal</span>
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl text-[#174C4B]">
                  Offer Letter Authentication & Verification
                </h2>
                <p className="text-sm text-[#292E2C]/80 max-w-2xl">
                  Have you received an official Offer of Employment from Nannies Inc. or an associated partner? Enter your unique reference code below to inspect your verified record, approval status, and document preview.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setActiveTab('apply')}
                className="shrink-0 text-xs font-semibold text-[#174C4B] underline underline-offset-4 hover:text-[#0F3332]"
              >
                Need to apply first? Click here →
              </button>
            </div>

            {/* Embedded Offer Letter Verification Component */}
            <OfferLetterVerification showTitleHeader={false} />
          </div>
        )}

        {activeTab === 'apply' && (
          <div className="space-y-8 animate-in fade-in duration-300">
            <div className="max-w-4xl mx-auto">
              <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#174C4B]">
                    Candidate Application
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl text-[#174C4B] mt-1">
                    Submit Your Candidate Profile
                  </h2>
                  <p className="text-xs sm:text-sm text-[#5F6864] mt-1">
                    Tell us about your caregiving experience, certifications, and Canadian work status.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveTab('verify')}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-800 bg-emerald-50 hover:bg-emerald-100 px-3 py-2 rounded-lg border border-emerald-200 transition-colors self-start sm:self-auto cursor-pointer"
                >
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Already have an Offer Letter? Check it here</span>
                </button>
              </div>

              <InquiryForm
                initialServiceType="applicant"
                isEmbedded={true}
              />
            </div>
          </div>
        )}

      </section>

      {/* Candidate Standards & Values */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-t border-[#292E2C]/10 pt-12">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#174C4B]">
              Caregiver First Commitment
            </span>
            <h3 className="font-serif text-3xl text-[#174C4B]">
              Why Qualified Caregivers Choose Nannies Inc.
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-[#292E2C]/10 space-y-3 shadow-2xs">
              <span className="text-2xl">🌱</span>
              <h4 className="font-serif text-lg text-[#174C4B]">Respectful Placements</h4>
              <p className="text-xs sm:text-sm text-[#5F6864] leading-relaxed">
                We match you with vetted families whose household needs, expectations, and compensation match your skills and experience.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-[#292E2C]/10 space-y-3 shadow-2xs">
              <span className="text-2xl">⚖️</span>
              <h4 className="font-serif text-lg text-[#174C4B]">Fair Labour Standards</h4>
              <p className="text-xs sm:text-sm text-[#5F6864] leading-relaxed">
                All placements follow written employment agreements adhering strictly to Canadian provincial Employment Standards and minimum wage legislation.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-[#292E2C]/10 space-y-3 shadow-2xs">
              <span className="text-2xl">🤝</span>
              <h4 className="font-serif text-lg text-[#174C4B]">In-House Support</h4>
              <p className="text-xs sm:text-sm text-[#5F6864] leading-relaxed">
                Our placement coordinators and immigration specialists provide continuous guidance throughout your candidate application, offer letter verification, and transition.
              </p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
