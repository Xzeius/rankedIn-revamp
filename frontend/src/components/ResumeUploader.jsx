import React, { useRef, useState } from 'react';
import { uploadResume } from '../api/candidates';

/**
 * ResumeUploader – drag-and-drop PDF upload (Art Deco styled)
 */
export default function ResumeUploader({ onUploaded }) {
  const [status, setStatus]     = useState(null); // null | 'uploading' | 'success' | 'error'
  const [message, setMessage]   = useState('');
  const [isDragging, setDragging] = useState(false);
  const inputRef = useRef(null);

  async function handleFile(file) {
    if (!file || file.type !== 'application/pdf') {
      setStatus('error');
      setMessage('Only PDF files are accepted.');
      return;
    }
    setStatus('uploading');
    setMessage(`Uploading "${file.name}"…`);
    try {
      const candidate = await uploadResume(file);
      setStatus('success');
      setMessage(`Parsed: ${candidate.name}`);
      onUploaded(candidate);
    } catch (err) {
      setStatus('error');
      setMessage(err.message || 'Upload failed. Check your Gemini API key.');
    }
  }

  const borderColor = isDragging
    ? 'rgba(212,175,55,0.7)'
    : status === 'error'
    ? 'rgba(239,68,68,0.4)'
    : status === 'success'
    ? 'rgba(34,197,94,0.4)'
    : 'rgba(212,175,55,0.25)';

  return (
    <div
      className="p-8 flex flex-col items-center gap-4 text-center cursor-pointer transition-all duration-200 relative"
      style={{
        border: `2px dashed ${borderColor}`,
        background: isDragging ? 'rgba(212,175,55,0.05)' : 'transparent',
      }}
      onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => { e.preventDefault(); setDragging(false); handleFile(e.dataTransfer.files[0]); }}
      onClick={() => inputRef.current?.click()}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && inputRef.current?.click()}
    >
      <input
        ref={inputRef}
        type="file"
        accept="application/pdf"
        className="hidden"
        onChange={(e) => handleFile(e.target.files[0])}
      />

      {/* Icon */}
      <div
        className="w-12 h-12 flex items-center justify-center text-xl"
        style={{
          border: `1px solid ${borderColor}`,
          color: 'var(--gold)',
        }}
      >
        {status === 'uploading' ? (
          <span
            className="w-5 h-5 border-2 border-t-transparent rounded-full animate-spin"
            style={{ borderColor: 'var(--gold)', borderTopColor: 'transparent' }}
          />
        ) : '◈'}
      </div>

      <div>
        <p
          className="text-xs tracking-widest uppercase font-semibold"
          style={{ color: status === 'uploading' ? 'var(--gold)' : 'var(--champagne)' }}
        >
          {status === 'uploading' ? 'Parsing with Gemini AI…' : 'Upload Resume PDF'}
        </p>
        <p className="text-xs mt-1" style={{ color: 'var(--pewter)' }}>
          {status === 'uploading' ? 'This may take a few seconds' : 'Drop a PDF here or click to browse'}
        </p>
      </div>

      {message && (
        <p
          className="text-xs font-medium tracking-wide"
          style={{
            color: status === 'error'   ? 'rgba(239,68,68,0.8)'   :
                   status === 'success' ? 'rgba(34,197,94,0.8)'   :
                   'var(--gold)',
          }}
        >
          {message}
        </p>
      )}
    </div>
  );
}
