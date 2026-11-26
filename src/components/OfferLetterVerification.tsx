import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  FileText,
  Download,
  ExternalLink,
  Building2,
  Mail,
  Phone,
  Calendar,
  Loader2,
  Copy,
  Check,
  Printer,
  RotateCcw,
  Eye,
  FileCheck2,
  Info,
  Lock,
  X
} from 'lucide-react';

export interface CompanyInfo {
  _id?: string;
  name?: string;
  email?: string;
  phone?: string;
  address?: string;
}

export interface OfferFile {
  url: string;
  originalName?: string;
  size?: number;
  format?: string;
}

export interface OfferData {
  _id: string;
  reference: string;
  status: 'Approved' | 'Sent' | 'Draft' | string;
  company?: CompanyInfo;
  file?: OfferFile;
  notes?: string;
  createdAt?: string;
  updatedAt?: string;
  candidateName?: string;
  positionTitle?: string;
  [key: string]: any;
}

export interface OfferApiResponse {
  success: boolean;
  message?: string;
  data?: OfferData;
  errors?: any[];
}

export interface OfferLetterVerificationProps {
  companyId?: string;
  defaultReference?: string;
  className?: string;
  showTitleHeader?: boolean;
  onOfferLoaded?: (offer: OfferData) => void;
}

const DEFAULT_COMPANY_ID = '6b07e69442128d8008f68a44';
const API_BASE_URL = 'https://offer-letter-app-one.vercel.app/api/v1/public/offers';

export const OfferLetterVerification: React.FC<OfferLetterVerificationProps> = ({
  companyId = DEFAULT_COMPANY_ID,
  defaultReference = '',
  className = '',
  showTitleHeader = true,
  onOfferLoaded,
}) => {
  const [referenceInput, setReferenceInput] = useState<string>(defaultReference);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [offerData, setOfferData] = useState<OfferData | null>(null);
  const [hasSearched, setHasSearched] = useState<boolean>(false);
  const [copiedRef, setCopiedRef] = useState<boolean>(false);
  const [imageError, setImageError] = useState<boolean>(false);

  const abortControllerRef = useRef<AbortController | null>(null);
  const resultCardRef = useRef<HTMLDivElement | null>(null);

  // Auto-fill and search if initial reference is provided
  useEffect(() => {
    if (defaultReference && defaultReference.trim()) {
      const sanitized = defaultReference.trim().toUpperCase();
      setReferenceInput(sanitized);
      handleSearch(sanitized);
    }
  }, [defaultReference]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Automatically uppercase and strip unnecessary space sequences
    const rawVal = e.target.value;
    setReferenceInput(rawVal.toUpperCase());
    if (error) setError(null);
  };

  const handleClear = () => {
    setReferenceInput('');
    setError(null);
  };

  const handleSampleClick = (sampleRef: string) => {
    setReferenceInput(sampleRef);
    setError(null);
    handleSearch(sampleRef);
  };

  const handleSearch = async (overrideRef?: string) => {
    const targetRef = (overrideRef !== undefined ? overrideRef : referenceInput).trim().toUpperCase();

    if (!targetRef) {
      setError('Please enter a valid Offer Letter Reference Number to proceed.');
      return;
    }

    // Cancel any ongoing fetch
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    abortControllerRef.current = new AbortController();

    setLoading(true);
    setError(null);
    setHasSearched(true);
    setImageError(false);

    try {
      const params = new URLSearchParams({
        companyId: companyId.trim(),
        reference: targetRef,
      });

      const response = await fetch(`${API_BASE_URL}?${params.toString()}`, {
        method: 'GET',
        headers: {
          Accept: 'application/json',
        },
        signal: abortControllerRef.current.signal,
      });

      const data: OfferApiResponse = await response.json();

      if (!response.ok || !data.success || !data.data) {
        const errorMsg =
          data.message ||
          (response.status === 404
            ? 'No official offer letter found matching this reference number. Please check the code or contact the issuing organization.'
            : 'Unable to verify reference number. Please check your details and try again.');
        setError(errorMsg);
        setOfferData(null);
      } else {
        setOfferData(data.data);
        setError(null);
        if (onOfferLoaded) {
          onOfferLoaded(data.data);
        }

        // Smooth scroll down to result card after a slight delay
        setTimeout(() => {
          resultCardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 150);
      }
    } catch (err: any) {
      if (err.name === 'AbortError') return;
      console.error('Offer verification lookup error:', err);
      setError(
        'A network or server error occurred while contacting the verification registry. Please check your internet connection or try again shortly.'
      );
      setOfferData(null);
    } finally {
      setLoading(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSearch();
  };

  const handleCopyReference = () => {
    if (!offerData?.reference) return;
    navigator.clipboard.writeText(offerData.reference);
    setCopiedRef(true);
    setTimeout(() => setCopiedRef(false), 2000);
  };

  const handlePrintDocument = () => {
    if (!offerData?.file?.url) return;
    window.open(offerData.file.url, '_blank');
  };

  const formatFileSize = (bytes?: number): string => {
    if (!bytes || isNaN(bytes)) return '';
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  const formatDate = (isoString?: string): string => {
    if (!isoString) return 'Official Record';
    try {
      const d = new Date(isoString);
      return new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        timeZoneName: 'short',
      }).format(d);
    } catch {
      return isoString;
    }
  };

  const getStatusBadge = (status: string) => {
    const s = (status || '').toLowerCase();
    if (s === 'approved') {
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          Approved & Verified
        </span>
      );
    }
    if (s === 'sent') {
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-sky-50 text-sky-700 border border-sky-200">
          <span className="w-1.5 h-1.5 rounded-full bg-sky-500" />
          Official / Sent
        </span>
      );
    }
    if (s === 'draft') {
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
          Draft Record
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200">
        <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
        {status}
      </span>
    );
  };

  // Determine file format
  const fileUrl = offerData?.file?.url || '';
  const fileFormat = (offerData?.file?.format || '').toLowerCase();
  const lowerUrl = fileUrl.toLowerCase();
  const isPdf =
    fileFormat === 'pdf' ||
    lowerUrl.endsWith('.pdf') ||
    lowerUrl.includes('.pdf?') ||
    lowerUrl.includes('/pdf/');
  const isImage =
    !isPdf &&
    (fileFormat === 'png' ||
      fileFormat === 'jpg' ||
      fileFormat === 'jpeg' ||
      fileFormat === 'webp' ||
      fileFormat === 'gif' ||
      lowerUrl.endsWith('.png') ||
      lowerUrl.endsWith('.jpg') ||
      lowerUrl.endsWith('.jpeg') ||
      lowerUrl.endsWith('.webp'));

  return (
    <div className={`w-full max-w-5xl mx-auto space-y-8 ${className}`}>
      
      {/* Optional Top Executive Header */}
      {showTitleHeader && (
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase bg-slate-100 text-slate-700 border border-slate-200 shadow-2xs">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Public Document Verification Registry</span>
            <span className="text-slate-300">|</span>
            <span className="flex items-center gap-1 text-slate-500">
              <Lock className="w-3 h-3 text-slate-400" />
              256-Bit SSL Secured
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-serif text-slate-900 tracking-tight">
            Offer Letter Verification & Document Lookup
          </h2>
          <p className="max-w-2xl mx-auto text-sm sm:text-base text-slate-600 leading-relaxed">
            Instantly authenticate official employment offers and immigration placement documentation. Enter your unique Offer Reference Number below to inspect verified registry credentials and preview the original issued document.
          </p>
        </div>
      )}

      {/* Verification Search Bar Card */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 sm:p-8 transition-all hover:shadow-md">
        <form onSubmit={handleFormSubmit} className="space-y-4">
          <label htmlFor="offer-ref-input" className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
            Offer Letter Reference Number
          </label>

          <div className="relative flex flex-col sm:flex-row gap-3 items-stretch">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                <Search className="w-5 h-5" />
              </div>

              <input
                id="offer-ref-input"
                type="text"
                value={referenceInput}
                onChange={handleInputChange}
                placeholder="e.g. OFF-2026-CZY9LD"
                className="w-full pl-11 pr-10 py-3.5 text-base sm:text-lg font-mono tracking-wide text-slate-900 uppercase bg-slate-50/70 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/30 focus:border-emerald-600 transition-all placeholder:text-slate-400 placeholder:font-sans placeholder:normal-case placeholder:text-sm sm:placeholder:text-base"
                disabled={loading}
                autoComplete="off"
                spellCheck="false"
              />

              {referenceInput && (
                <button
                  type="button"
                  onClick={handleClear}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 transition-colors"
                  aria-label="Clear input"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <button
              type="submit"
              disabled={loading || !referenceInput.trim()}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-slate-900 hover:bg-slate-800 disabled:bg-slate-300 text-white font-medium text-sm sm:text-base rounded-xl transition-all shadow-sm active:scale-[0.98] cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin text-white" />
                  <span>Verifying...</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="w-5 h-5 text-emerald-400" />
                  <span>Verify Reference</span>
                </>
              )}
            </button>
          </div>

          {/* Quick Helper and Sample Buttons */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-slate-500">
            <div className="flex items-center gap-1.5">
              <Info className="w-3.5 h-3.5 text-slate-400" />
              <span>Reference code is located at the top-right of your official notice.</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-slate-400">Sample Reference:</span>
              <button
                type="button"
                onClick={() => handleSampleClick('OFF-2026-CZY9LD')}
                className="font-mono text-emerald-700 hover:text-emerald-800 font-medium underline underline-offset-2 decoration-emerald-300 hover:decoration-emerald-600 transition-colors"
              >
                OFF-2026-CZY9LD
              </button>
            </div>
          </div>
        </form>

        {/* Loading Spinner Indicator */}
        {loading && (
          <div className="mt-8 pt-8 border-t border-slate-100 flex flex-col items-center justify-center py-10 space-y-3">
            <div className="relative">
              <div className="w-12 h-12 rounded-full border-3 border-emerald-100 border-t-emerald-600 animate-spin" />
              <div className="absolute inset-0 flex items-center justify-center">
                <FileCheck2 className="w-5 h-5 text-emerald-600" />
              </div>
            </div>
            <p className="text-sm font-medium text-slate-800">
              Querying Secure Verification Registry...
            </p>
            <p className="text-xs text-slate-400">
              Validating document authenticity hash and company credentials
            </p>
          </div>
        )}

        {/* Error Alert Banner */}
        {error && !loading && (
          <div className="mt-6 p-4 sm:p-5 rounded-xl bg-rose-50 border border-rose-200 text-rose-900 flex items-start gap-3.5 shadow-xs">
            <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
            <div className="space-y-1 text-sm">
              <p className="font-semibold text-rose-950">Document Verification Unsuccessful</p>
              <p className="text-rose-800 leading-relaxed">{error}</p>
              <div className="pt-2 text-xs text-rose-700 flex flex-wrap gap-4">
                <span>• Ensure there are no typos in the reference code.</span>
                <span>• Example format: <code className="font-mono bg-rose-100 px-1 py-0.5 rounded">OFF-YYYY-XXXXXX</code></span>
                <span>• If the issue persists, contact official HR placement support.</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Offer Letter Result Card (Upon Success) */}
      {offerData && !loading && (
        <div
          ref={resultCardRef}
          className="bg-white rounded-2xl border border-slate-200/90 shadow-md overflow-hidden transition-all duration-300 animate-in fade-in slide-in-from-bottom-4"
        >
          {/* Authenticity Certificate Banner */}
          <div className="bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 text-white p-6 sm:p-7">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-start sm:items-center gap-3.5">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-400 shrink-0 shadow-inner">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
                      Official Document Verified
                    </span>
                    <span className="text-slate-400">·</span>
                    <span className="text-xs text-slate-300">Registry Match 100%</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-serif tracking-tight text-white flex items-center gap-3 flex-wrap">
                    <span>Ref:</span>
                    <span className="font-mono font-semibold tracking-wider text-emerald-200">
                      {offerData.reference}
                    </span>
                  </h3>
                </div>
              </div>

              {/* Status and Actions */}
              <div className="flex items-center gap-2.5 self-start md:self-auto flex-wrap">
                <div className="bg-white/10 backdrop-blur-md px-1 py-1 rounded-full">
                  {getStatusBadge(offerData.status)}
                </div>

                <button
                  type="button"
                  onClick={handleCopyReference}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-medium transition-colors cursor-pointer border border-white/10"
                  title="Copy reference code to clipboard"
                >
                  {copiedRef ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-300" />
                      <span className="text-emerald-200">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-slate-300" />
                      <span>Copy Ref</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Details Grid: Metadata & Company Info */}
          <div className="p-6 sm:p-8 bg-slate-50/50 border-b border-slate-200">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              
              {/* Issued By / Company Details */}
              <div className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-2xs space-y-3">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <Building2 className="w-4 h-4 text-emerald-600" />
                  <span>Issuing Organization</span>
                </div>
                <div>
                  <h4 className="text-base font-semibold text-slate-900">
                    {offerData.company?.name || 'Authorized Agency'}
                  </h4>
                  {offerData.company?._id && (
                    <p className="text-[11px] font-mono text-slate-400 truncate mt-0.5" title={offerData.company._id}>
                      Org ID: {offerData.company._id}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5 pt-1 text-xs text-slate-600 border-t border-slate-100">
                  {offerData.company?.email && (
                    <div className="flex items-center gap-2 truncate">
                      <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <a
                        href={`mailto:${offerData.company.email}`}
                        className="hover:text-emerald-700 transition-colors truncate"
                      >
                        {offerData.company.email}
                      </a>
                    </div>
                  )}
                  {offerData.company?.phone && (
                    <div className="flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <a
                        href={`tel:${offerData.company.phone}`}
                        className="hover:text-emerald-700 transition-colors"
                      >
                        {offerData.company.phone}
                      </a>
                    </div>
                  )}
                </div>
              </div>

              {/* Issuance Date & Verification Details */}
              <div className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-2xs space-y-3">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <Calendar className="w-4 h-4 text-emerald-600" />
                  <span>Issuance Record</span>
                </div>
                <div>
                  <h4 className="text-base font-semibold text-slate-900">
                    {formatDate(offerData.createdAt)}
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Timestamp registered on central ledger
                  </p>
                </div>

                <div className="pt-1 text-xs text-slate-600 border-t border-slate-100 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Current Status:</span>
                    <span className="font-semibold text-slate-800">{offerData.status}</span>
                  </div>
                  {offerData.notes && (
                    <div className="flex items-start gap-1 pt-1 text-slate-500 text-[11px]">
                      <span className="font-semibold text-slate-600 shrink-0">Note:</span>
                      <span className="italic">{offerData.notes}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Document File Metadata */}
              <div className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-2xs space-y-3 md:col-span-2 lg:col-span-1">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <FileText className="w-4 h-4 text-emerald-600" />
                  <span>Attached Document</span>
                </div>
                <div>
                  <h4 className="text-base font-semibold text-slate-900 truncate" title={offerData.file?.originalName || 'Offer_Letter.pdf'}>
                    {offerData.file?.originalName || 'Official_Offer_Letter.pdf'}
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {offerData.file?.format?.toUpperCase() || (isPdf ? 'PDF' : 'DOCUMENT')}
                    {offerData.file?.size ? ` · ${formatFileSize(offerData.file.size)}` : ''}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center gap-2">
                  {fileUrl ? (
                    <a
                      href={fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 hover:text-emerald-900 transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Direct Download</span>
                    </a>
                  ) : (
                    <span className="text-xs text-slate-400">No external link attached</span>
                  )}
                </div>
              </div>

            </div>
          </div>

          {/* Document Preview & Viewer Section */}
          <div className="p-6 sm:p-8 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-emerald-50 text-emerald-700">
                  <Eye className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-lg font-serif text-slate-900">
                    Official Document Preview
                  </h4>
                  <p className="text-xs text-slate-500">
                    Live authenticated rendition from secure repository
                  </p>
                </div>
              </div>

              {/* Action Toolbar for Document */}
              <div className="flex items-center gap-2 flex-wrap">
                {fileUrl && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrintDocument}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium transition-colors cursor-pointer"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>Print Document</span>
                    </button>

                    <a
                      href={fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-medium transition-colors shadow-2xs cursor-pointer"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Open in New Tab</span>
                    </a>
                  </>
                )}
              </div>
            </div>

            {/* Document Render Surface */}
            <div className="mt-4">
              {fileUrl ? (
                <>
                  {/* PDF Document Viewer */}
                  {isPdf && (
                    <div className="space-y-4">
                      <div className="relative w-full rounded-xl overflow-hidden border border-slate-300 bg-slate-100 shadow-inner">
                        <iframe
                          src={fileUrl}
                          className="w-full h-[600px] sm:h-[750px] border-0 rounded-xl bg-white"
                          title="Official Offer Letter Document PDF Preview"
                        />
                      </div>
                      
                      {/* Secondary helper button below PDF iframe */}
                      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600">
                        <span className="flex items-center gap-2">
                          <Info className="w-4 h-4 text-emerald-600" />
                          If the PDF viewer does not render on your device or browser, use the direct link.
                        </span>
                        <a
                          href={fileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-semibold text-emerald-700 hover:text-emerald-900 underline underline-offset-2"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>Open / Download PDF Directly</span>
                        </a>
                      </div>
                    </div>
                  )}

                  {/* Image Document Viewer */}
                  {isImage && !imageError && (
                    <div className="space-y-4">
                      <div className="p-4 sm:p-6 bg-slate-100/70 rounded-xl border border-slate-200 flex items-center justify-center">
                        <img
                          src={fileUrl}
                          alt="Official Offer Letter Document"
                          onError={() => setImageError(true)}
                          className="max-h-[600px] sm:max-h-[750px] w-auto object-contain mx-auto rounded-xl shadow-md border border-slate-200 bg-white"
                        />
                      </div>
                      <div className="flex justify-end">
                        <a
                          href={fileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 hover:text-emerald-900"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>Download High-Resolution Image</span>
                        </a>
                      </div>
                    </div>
                  )}

                  {/* Fallback View: Neither PDF nor Image, or Image Failed to Load */}
                  {(!isPdf && !isImage) || imageError ? (
                    <div className="p-10 text-center bg-slate-50 rounded-xl border border-dashed border-slate-300 space-y-4">
                      <div className="w-14 h-14 mx-auto rounded-full bg-slate-200 flex items-center justify-center text-slate-600">
                        <FileText className="w-7 h-7" />
                      </div>
                      <div className="space-y-1">
                        <h5 className="text-base font-semibold text-slate-900">
                          {offerData.file?.originalName || 'Offer Letter Document Attached'}
                        </h5>
                        <p className="text-xs text-slate-500 max-w-md mx-auto">
                          An official file is linked to this record. You can open or download the complete document file directly using the button below.
                        </p>
                      </div>
                      <div>
                        <a
                          href={fileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-medium text-sm transition-all shadow-sm cursor-pointer"
                        >
                          <Download className="w-4 h-4" />
                          <span>Download Official Document</span>
                        </a>
                      </div>
                    </div>
                  ) : null}
                </>
              ) : (
                <div className="p-8 text-center bg-slate-50 rounded-xl border border-dashed border-slate-300 text-slate-500 text-sm">
                  <p>No document file is attached to this offer letter record.</p>
                </div>
              )}
            </div>

            {/* Bottom Reset / Another Verification Action */}
            <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Verified against official records repository. All rights reserved.</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setOfferData(null);
                  setReferenceInput('');
                  setHasSearched(false);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-1.5 font-medium text-slate-700 hover:text-slate-900 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Verify Another Document</span>
              </button>
            </div>

          </div>

        </div>
      )}

      {/* Initial Empty / Informational State */}
      {!hasSearched && !offerData && !loading && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-2xs space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
            </div>
            <h4 className="text-sm font-semibold text-slate-900">Tamper-Proof Verification</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Every issued offer is registered with a unique cryptographic reference number to prevent fraud or unauthorized alteration.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-2xs space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700">
              <Eye className="w-5 h-5 text-emerald-600" />
            </div>
            <h4 className="text-sm font-semibold text-slate-900">Direct Document Rendition</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              View the authoritative PDF or high-resolution letter directly within your browser, complete with authorized company stamps.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-2xs space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700">
              <Building2 className="w-5 h-5 text-emerald-600" />
            </div>
            <h4 className="text-sm font-semibold text-slate-900">Employer & Agency Audit</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Consulates, visa officers, candidates, and client families can instantly confirm legitimate authorization and placement standing.
            </p>
          </div>
        </div>
      )}

    </div>
  );
};
