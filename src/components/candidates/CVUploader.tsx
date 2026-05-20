import { useRef, useState } from 'react';
import { Upload, FileText, X, Download, Eye } from 'lucide-react';
import type { CVFile } from '../../types';
import { ACCEPTED_CV_TYPES, MAX_CV_SIZE_BYTES } from '../../constants';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';

interface Props {
  cvFile?: CVFile;
  onChange: (file: CVFile | undefined) => void;
}

export function CVUploader({ cvFile, onChange }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState('');
  const [previewing, setPreviewing] = useState(false);

  function handleFile(file: File) {
    setError('');
    if (!ACCEPTED_CV_TYPES.includes(file.type)) {
      setError('יש להעלות קובץ PDF או Word בלבד.');
      return;
    }
    if (file.size > MAX_CV_SIZE_BYTES) {
      setError('גודל הקובץ חייב להיות עד 3MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      onChange({
        id: crypto.randomUUID(),
        originalName: file.name,
        dataUrl: reader.result as string,
        mimeType: file.type,
        uploadedAt: new Date().toISOString(),
        sizeBytes: file.size,
      });
    };
    reader.readAsDataURL(file);
  }

  if (cvFile) {
    return (
      <div>
        <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl border border-slate-200">
          <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center flex-shrink-0">
            <FileText size={20} className="text-indigo-600" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-slate-800 truncate">{cvFile.originalName}</p>
            <p className="text-xs text-slate-500">{(cvFile.sizeBytes / 1024).toFixed(0)} KB</p>
          </div>
          <div className="flex items-center gap-1">
            {cvFile.mimeType === 'application/pdf' && (
              <Button size="sm" variant="ghost" onClick={() => setPreviewing(true)} title="תצוגה מקדימה">
                <Eye size={16} />
              </Button>
            )}
            <a href={cvFile.dataUrl} download={cvFile.originalName}>
              <Button size="sm" variant="ghost" title="הורד">
                <Download size={16} />
              </Button>
            </a>
            <Button size="sm" variant="ghost" className="text-red-500 hover:bg-red-50" onClick={() => onChange(undefined)} title="הסר">
              <X size={16} />
            </Button>
          </div>
        </div>

        <Modal isOpen={previewing} onClose={() => setPreviewing(false)} title={cvFile.originalName} size="xl">
          <object data={cvFile.dataUrl} type="application/pdf" width="100%" height="600px">
            <p className="text-slate-500 text-sm">הדפדפן אינו תומך בתצוגה מקדימה של PDF.
              <a href={cvFile.dataUrl} download={cvFile.originalName} className="text-indigo-600 mr-1">לחץ כאן להורדה</a>
            </p>
          </object>
        </Modal>
      </div>
    );
  }

  return (
    <div>
      <div
        className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors ${
          dragging ? 'border-indigo-400 bg-indigo-50' : 'border-slate-300 hover:border-indigo-300 hover:bg-slate-50'
        }`}
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => { e.preventDefault(); setDragging(false); const f = e.dataTransfer.files[0]; if (f) handleFile(f); }}
      >
        <Upload size={28} className="mx-auto text-slate-400 mb-3" />
        <p className="text-sm font-medium text-slate-700">גרור קובץ לכאן או לחץ לבחירה</p>
        <p className="text-xs text-slate-500 mt-1">PDF, DOC, DOCX עד 3MB</p>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept=".pdf,.doc,.docx"
        className="hidden"
        onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); }}
      />
      {error && <p className="text-red-500 text-xs mt-2">{error}</p>}
    </div>
  );
}
