import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  ExternalLink,
  ShieldCheck,
  X,
} from 'lucide-react';
import type { Certificate } from '../../types';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface CertificateModalProps {
  certificates: Certificate[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function CertificateModal({
  certificates,
  activeIndex,
  onClose,
  onChangeIndex,
}: CertificateModalProps) {
  const reducedMotion = useReducedMotion();
  const [imgError, setImgError] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [copiedId, setCopiedId] = useState(false);

  const isOpen = activeIndex !== null && certificates[activeIndex] !== undefined;
  const cert = isOpen ? certificates[activeIndex] : null;

  useEffect(() => {
    setImgError(false);
    setImgLoaded(false);
    setCopiedId(false);
  }, [activeIndex]);

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + certificates.length) % certificates.length);
      } else if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % certificates.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, activeIndex, certificates.length, onClose, onChangeIndex]);

  const handleCopyCredential = async () => {
    if (!cert?.credentialId || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(cert.credentialId);
      setCopiedId(true);
      window.setTimeout(() => setCopiedId(false), 1800);
    } catch {
      // Clipboard might be restricted in non-HTTPS contexts
    }
  };

  const goPrev = () => {
    if (activeIndex === null) return;
    onChangeIndex((activeIndex - 1 + certificates.length) % certificates.length);
  };

  const goNext = () => {
    if (activeIndex === null) return;
    onChangeIndex((activeIndex + 1) % certificates.length);
  };

  return (
    <AnimatePresence>
      {isOpen && cert && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Preview sertifikat ${cert.title}`}
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reducedMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[115] flex items-center justify-center bg-[#0A0A0A]/92 backdrop-blur-xl p-4 sm:p-6 overflow-y-auto"
        >
          <motion.div
            key={cert.id}
            initial={reducedMotion ? false : { opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative w-full max-w-5xl rounded-3xl overflow-hidden my-auto"
          >
            {/* Top Header Strip */}
            <div className="flex items-center justify-between gap-4 px-5 sm:px-7 py-4 border-b border-white/10">
              <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-[#A1A1A1]">
                <span className="text-[#FF5A1F] font-bold">
                  {String(activeIndex + 1).padStart(2, '0')}
                </span>
                <span>/</span>
                <span>{String(certificates.length).padStart(2, '0')}</span>
                <span className="hidden sm:inline text-white/25">&bull;</span>
                <span className="hidden sm:inline text-white">PREVIEW SERTIFIKAT</span>
              </div>

              <div className="flex items-center gap-2">
                {certificates.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Sertifikat sebelumnya"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Sertifikat berikutnya"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Tutup preview sertifikat"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition-colors hover:border-[#FF5A1F] hover:bg-[#FF5A1F] hover:text-[#0A0A0A]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left: High-res Document Preview */}
              <div className="lg:col-span-7 bg-[#0E0E0E]/90 p-4 sm:p-6 flex items-center justify-center border-b lg:border-b-0 lg:border-r border-white/10">
                <div className="relative w-full aspect-[7/5] overflow-hidden rounded-2xl border border-white/12 bg-[#161616] flex items-center justify-center">
                  {!imgLoaded && !imgError && (
                    <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-[#161616] to-[#FF5A1F]/15" />
                  )}

                  {!cert.image || imgError ? (
                    <div className="h-full w-full bg-gradient-to-br from-[#0A0A0A] via-[#1B0F09] to-[#FF5A1F]/35 p-6 sm:p-8 flex flex-col justify-between text-left">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs uppercase tracking-widest text-[#FF5A1F]">
                          {cert.issuer}
                        </span>
                        <ShieldCheck className="h-5 w-5 text-[#FF5A1F]" />
                      </div>
                      <h4 className="font-editorial text-2xl sm:text-3xl text-white">
                        {cert.title}
                      </h4>
                      <span className="font-mono text-xs text-[#A1A1A1]">
                        {cert.issuedAt}
                      </span>
                    </div>
                  ) : (
                    <img
                      src={cert.image}
                      alt={`Pratinjau sertifikat ${cert.title}`}
                      onLoad={() => setImgLoaded(true)}
                      onError={() => setImgError(true)}
                      className={`h-full w-full object-contain transition-opacity duration-300 ${
                        imgLoaded ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  )}
                </div>
              </div>

              {/* Right: Metadata & Verification CTA */}
              <div className="lg:col-span-5 p-5 sm:p-7 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-white">
                      {cert.category}
                    </span>
                    {cert.level && (
                      <span className="rounded-full bg-[#FF5A1F] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#0A0A0A]">
                        {cert.level}
                      </span>
                    )}
                  </div>

                  <div>
                    <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#FF5A1F] mb-1.5">
                      <Award className="h-4 w-4 shrink-0" />
                      <span>{cert.issuer}</span>
                    </div>
                    <h3 className="font-editorial text-2xl sm:text-3xl text-white leading-tight">
                      {cert.title}
                    </h3>
                  </div>

                  <div className="space-y-2.5 pt-2">
                    <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-xs">
                      <span className="inline-flex items-center gap-2 font-mono uppercase tracking-wider text-[#A1A1A1]">
                        <Calendar className="h-3.5 w-3.5 text-[#FF5A1F]" />
                        Diberikan
                      </span>
                      <span className="font-semibold text-white">{cert.issuedAt}</span>
                    </div>

                    {cert.expiresAt && (
                      <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-xs">
                        <span className="font-mono uppercase tracking-wider text-[#A1A1A1]">
                          Berlaku Hingga
                        </span>
                        <span className="font-semibold text-white">{cert.expiresAt}</span>
                      </div>
                    )}

                    {cert.credentialId && (
                      <div className="flex items-center justify-between gap-2 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-xs">
                        <span className="font-mono uppercase tracking-wider text-[#A1A1A1] shrink-0">
                          ID Kredensial
                        </span>
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="font-mono font-semibold text-white truncate">
                            {cert.credentialId}
                          </span>
                          <button
                            type="button"
                            onClick={handleCopyCredential}
                            aria-label="Salin ID kredensial"
                            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#A1A1A1] transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
                          >
                            {copiedId ? (
                              <Check className="h-3.5 w-3.5 text-[#FF5A1F]" />
                            ) : (
                              <Copy className="h-3.5 w-3.5" />
                            )}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-3 pt-4 border-t border-white/10">
                  {cert.url ? (
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#FF5A1F] px-5 py-3.5 font-mono text-xs font-bold uppercase tracking-wider text-[#0A0A0A] transition-all hover:bg-[#FF6B00] hover:shadow-[0_0_24px_rgba(255,90,31,0.45)]"
                    >
                      <span>Verifikasi Sertifikat Resmi</span>
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  ) : (
                    <div className="flex items-center gap-2.5 rounded-2xl border border-[#FF5A1F]/35 bg-[#FF5A1F]/10 px-4 py-3 text-xs text-white/90">
                      <ShieldCheck className="h-4 w-4 text-[#FF5A1F] shrink-0" />
                      <span>Dokumen sertifikat resmi organisasi SMK Negeri 1 Purwokerto.</span>
                    </div>
                  )}

                  <p className="text-center font-mono text-[10px] uppercase tracking-widest text-[#A1A1A1]">
                    Gunakan tombol ← / → untuk berpindah • Esc untuk tutup
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
