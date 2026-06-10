import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Upload, FileText, CheckCircle2, Trash2, Send, Loader2, AlertCircle } from 'lucide-react';

interface DemoSchedulerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function DemoScheduler({ isOpen, onClose }: DemoSchedulerProps) {
  const [companyName, setCompanyName] = useState('');
  const [companyEmail, setCompanyEmail] = useState('');
  const [description, setDescription] = useState('');
  const [pdfFiles, setPdfFiles] = useState<File[]>([]);
  const [dragActive, setDragActive] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [previewEmailUrl, setPreviewEmailUrl] = useState<string | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selected: File[] = [];
      for (let i = 0; i < e.target.files.length; i++) {
        const file = e.target.files[i];
        if (file && file.type === 'application/pdf') {
          selected.push(file);
        }
      }
      setPdfFiles(prev => [...prev, ...selected]);
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files) {
      const dropped: File[] = [];
      for (let i = 0; i < e.dataTransfer.files.length; i++) {
        const file = e.dataTransfer.files[i];
        if (file && file.type === 'application/pdf') {
          dropped.push(file);
        }
      }
      setPdfFiles(prev => [...prev, ...dropped]);
    }
  };

  const removeFile = (idx: number) => {
    setPdfFiles(prev => prev.filter((_, i) => i !== idx));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName.trim() || !companyEmail.trim() || !description.trim()) return;

    setSubmitting(true);
    setSubmitError(null);
    setPreviewEmailUrl(null);

    try {
      const formData = new FormData();
      formData.append('companyName', companyName);
      formData.append('companyEmail', companyEmail);
      formData.append('description', description);
      
      pdfFiles.forEach((file) => {
        formData.append('pdfs', file);
      });

      const res = await fetch('/api/submit-brief', {
        method: 'POST',
        body: formData,
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Server failed to deliver brief');
      }

      const data = await res.json();
      if (data.previewUrl) {
        setPreviewEmailUrl(data.previewUrl);
      }
      setSubmitted(true);
    } catch (err: any) {
      console.error('[SUBMISSION ERROR]', err);
      setSubmitError(err.message || 'Connecting to server failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setCompanyName('');
    setCompanyEmail('');
    setDescription('');
    setPdfFiles([]);
    setSubmitted(false);
    setSubmitError(null);
    setPreviewEmailUrl(null);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.98 }}
        transition={{ duration: 0.2 }}
        className="relative w-full max-w-lg border border-white/10 bg-[#070708] rounded-none overflow-hidden shadow-2xl"
        id="demo_scheduler_container"
      >
        {/* Subtle red accent border at top */}
        <div className="h-[2px] w-full bg-[#FF2222]" />

        {/* Close Button with Square/Sharp Border */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-zinc-400 hover:text-white border border-white/5 bg-zinc-950 hover:bg-zinc-900 transition-colors cursor-pointer p-2 rounded-none"
        >
          <X className="h-3.5 w-3.5" />
        </button>

        <div className="p-6 sm:p-8">
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.div
                key="brief_form_layout"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div className="mb-6">
                  <h3 className="text-lg font-sans font-medium text-white uppercase tracking-tight">Project Inquiry</h3>
                  <p className="text-[11px] text-zinc-500 font-sans mt-1">
                    Fill out the fields to initiate briefing.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Company Name */}
                  <div className="space-y-1">
                    <label className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest font-bold">
                      Company Name
                    </label>
                    <input
                      type="text"
                      required
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="e.g. Acme Studio"
                      className="w-full bg-zinc-950/60 border border-white/10 focus:border-[#FF2222]/60 focus:ring-0 text-xs text-white placeholder-zinc-600 outline-none p-3 rounded-none transition-colors font-sans"
                    />
                  </div>

                  {/* Company Email */}
                  <div className="space-y-1">
                    <label className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest font-bold">
                      Company Email
                    </label>
                    <input
                      type="email"
                      required
                      value={companyEmail}
                      onChange={(e) => setCompanyEmail(e.target.value)}
                      placeholder="e.g. hello@acme.com"
                      className="w-full bg-zinc-950/60 border border-white/10 focus:border-[#FF2222]/60 focus:ring-0 text-xs text-white placeholder-zinc-600 outline-none p-3 rounded-none transition-colors font-sans"
                    />
                  </div>

                  {/* Project Description */}
                  <div className="space-y-1">
                    <label className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest font-bold">
                      Project Description
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Specify campaign scope, aesthetic direction, or custom features needed..."
                      className="w-full bg-zinc-950/60 border border-white/10 focus:border-[#FF2222]/60 focus:ring-0 text-xs text-white placeholder-zinc-600 outline-none p-3 rounded-none transition-colors font-sans resize-none"
                    />
                  </div>

                  {/* PDF Upload Area on Project Description Section */}
                  <div className="space-y-2">
                    <label className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest font-bold block">
                      Attachment (PDF Brief)
                    </label>
                    
                    <div
                      onDragEnter={handleDrag}
                      onDragOver={handleDrag}
                      onDragLeave={handleDrag}
                      onDrop={handleDrop}
                      onClick={() => fileInputRef.current?.click()}
                      className={`border border-dashed p-4 text-center cursor-pointer transition-colors flex flex-col items-center justify-center space-y-1.5 rounded-none ${
                        dragActive 
                          ? 'border-[#FF2222] bg-[#FF2222]/5' 
                          : 'border-white/10 bg-zinc-950/30 hover:bg-zinc-950/60 hover:border-white/20'
                      }`}
                    >
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="application/pdf"
                        multiple
                        className="hidden"
                        onChange={handleFileChange}
                      />
                      <Upload className="h-4 w-4 text-zinc-500" />
                      <div className="text-[10px] text-zinc-400 font-sans">
                        <span className="text-[#FF2222]">Click to upload</span> or drag and drop a PDF file here
                      </div>
                    </div>

                    {/* PDF Files List */}
                    {pdfFiles.length > 0 && (
                      <div className="space-y-1 pt-1">
                        {pdfFiles.map((file, idx) => (
                          <div 
                            key={idx} 
                            className="flex items-center justify-between p-2 bg-zinc-950 border border-white/5 rounded-none"
                          >
                            <div className="flex items-center space-x-2 overflow-hidden pr-2">
                              <FileText className="h-3.5 w-3.5 text-[#FF2222] shrink-0" />
                              <span className="text-[10px] text-zinc-300 truncate font-sans">
                                {file.name}
                              </span>
                              <span className="text-[9px] text-zinc-600 font-mono shrink-0">
                                ({(file.size / 1024 / 1024).toFixed(2)} MB)
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                removeFile(idx);
                              }}
                              className="text-zinc-500 hover:text-red-400 p-1 transition-colors cursor-pointer"
                            >
                              <Trash2 className="h-3 w-3" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {submitError && (
                    <div className="p-3 bg-red-950/30 border border-red-500/20 text-red-400 text-[11px] font-sans flex items-start gap-2 rounded-none">
                      <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  {/* Submit Action */}
                  <div className="pt-3">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full flex items-center justify-center gap-2 bg-[#FF2222] hover:bg-[#D91B1B] disabled:bg-zinc-800 disabled:text-zinc-500 disabled:cursor-not-allowed text-white text-xs font-semibold tracking-wide py-3.5 px-4 rounded-none transition-all cursor-pointer shadow-lg active:scale-[0.99]"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="h-3.5 w-3.5" />
                          Send Inquiry
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </motion.div>
            ) : (
              <motion.div
                key="brief_success"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-10 text-center space-y-5"
              >
                <div className="flex justify-center">
                  <div className="h-12 w-12 bg-[#FF2222]/10 border border-[#FF2222]/35 flex items-center justify-center rounded-none text-[#FF2222]">
                    <CheckCircle2 className="h-5 w-5" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <h4 className="text-base font-sans font-medium text-white uppercase tracking-wider">Inquiry Transmitted!</h4>
                  <p className="text-[11px] text-zinc-400 font-sans leading-relaxed px-2">
                    Your brief for <strong>{companyName}</strong> has been transmitted automatically. No manual email client layout is required.
                  </p>
                  
                  {previewEmailUrl && (
                    <div className="p-3 bg-zinc-950 border border-white/5 rounded-none text-left mt-3">
                      <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest font-bold block mb-1">
                        Developer Verification URL
                      </span>
                      <p className="text-[10px] text-zinc-400 leading-relaxed font-sans mb-2">
                        Because you are operating in preview mode without manual SMTP host config, a full-fidelity mock delivery was successfully triggered. You can inspect the email body & attachments instantly here:
                      </p>
                      <a 
                        href={previewEmailUrl} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="text-[10px] text-[#FF2222] font-mono underline break-all inline-block hover:text-red-400"
                      >
                        {previewEmailUrl}
                      </a>
                    </div>
                  )}
                </div>

                <div className="pt-2">
                  <button
                    onClick={handleReset}
                    className="w-full text-xs font-semibold text-black bg-white hover:bg-zinc-200 py-3 px-6 rounded-none cursor-pointer transition-colors"
                  >
                    Close Window
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
