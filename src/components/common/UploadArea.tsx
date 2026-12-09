import React, { useState, useRef } from 'react';
import { Upload, CheckCircle2, ShieldCheck } from 'lucide-react';
import { Button } from './Button';
import { useApp } from '../../context/AppContext';

export const UploadArea: React.FC = () => {
  const { addRecord } = useApp();
  const [isDragging, setIsDragging] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('Public Works');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFiles(Array.from(e.dataTransfer.files));
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFiles(Array.from(e.target.files));
    }
  };

  const handleFiles = (files: File[]) => {
    files.forEach(file => {
      addRecord({
        document: file.name,
        type: file.name.split('.').pop()?.toUpperCase() as any || 'PDF',
        uploadedBy: 'City Clerk',
        category: selectedCategory,
        tags: ['Uploaded File', 'Public Record', selectedCategory],
        file: file
      });
    });
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-card">
      <div 
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-xl p-8 text-center transition-all duration-200 ${
          isDragging 
            ? 'border-blue-600 bg-blue-50/50 scale-[1.01]' 
            : 'border-slate-300 hover:border-slate-400 bg-slate-50/40'
        }`}
      >
        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleFileInput} 
          className="hidden" 
          multiple 
          accept=".pdf,.docx,.txt,.xlsx"
        />

        <div className="mx-auto w-14 h-14 rounded-full bg-blue-50 text-blue-700 flex items-center justify-center mb-4 border border-blue-100 shadow-2xs">
          <Upload className="w-7 h-7" />
        </div>

        <h4 className="text-base font-semibold text-slate-800">
          Drag and drop files here
        </h4>
        <p className="text-xs text-slate-500 mt-1 mb-4">
          Supported formats: <span className="font-semibold text-slate-700">PDF, DOCX, TXT, XLSX</span> (Max file size: 50MB)
        </p>

        <div className="flex items-center justify-center gap-4 flex-wrap mb-4">
          <div className="flex items-center gap-2 text-xs text-slate-600 bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-2xs">
            <span className="text-slate-400 font-medium">Category:</span>
            <select 
              value={selectedCategory} 
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-transparent font-semibold text-slate-800 focus:outline-none cursor-pointer"
            >
              <option value="Public Works">Public Works</option>
              <option value="Governance">Governance</option>
              <option value="Finance">Finance</option>
              <option value="Zoning">Zoning</option>
              <option value="Procurement">Procurement</option>
            </select>
          </div>
        </div>

        <div className="flex justify-center">
          <Button
            variant="primary"
            size="md"
            icon={<Upload className="w-4 h-4" />}
            onClick={() => fileInputRef.current?.click()}
          >
            Upload Records
          </Button>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
        <div className="flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>Automatic PII scan enabled upon upload</span>
        </div>
        <div className="flex items-center gap-1.5">
          <CheckCircle2 className="w-4 h-4 text-blue-600" />
          <span>Municipal OCR indexing queue ready</span>
        </div>
      </div>
    </div>
  );
};
