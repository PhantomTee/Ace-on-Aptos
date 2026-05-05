'use client';

import { useState } from "react";
import { toast } from "sonner";
import { Upload, Loader2 } from "lucide-react";

export function UploadForm() {
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [price, setPrice] = useState("0.01");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) {
      toast.error("Please select a media file.");
      return;
    }
    
    setIsUploading(true);
    // Simulate Shelby API ingest & Aptos transaction
    setTimeout(() => {
      toast.success("Successfully uploaded to Shelby Protocol & registered on Aptos.");
      setIsUploading(false);
      setFile(null);
    }, 2500);
  };

  return (
    <form onSubmit={handleUpload} className="space-y-6">
      <div className="space-y-3">
        <label className="text-xs font-black uppercase tracking-widest text-black font-mono">Media File</label>
        <div className="border-4 border-black border-dashed p-8 bg-[#f0f0f0] hover:bg-[#FF5F15]/10 hover:border-[#FF5F15] transition-colors text-center cursor-pointer relative group">
          <input 
            type="file" 
            accept="video/*,image/*" 
            onChange={handleFileChange}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
          <div className="flex flex-col items-center justify-center space-y-4 pointer-events-none">
            <Upload className="h-10 w-10 text-gray-500 group-hover:text-[#FF5F15] transition-colors" />
            <span className="text-sm font-mono font-bold text-black uppercase tracking-widest">
              {file ? file.name : "Select or drag media"}
            </span>
          </div>
        </div>
      </div>
      
      <div className="space-y-3">
        <label className="text-xs font-black uppercase tracking-widest text-black font-mono">Price per tip (APT)</label>
        <input 
          type="number" 
          step="0.0001"
          min="0"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="w-full bg-white border-4 border-black px-4 py-3 font-mono font-bold text-lg focus:outline-none focus:border-[#FF5F15] transition-colors shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
        />
      </div>

      <button 
        type="submit" 
        disabled={isUploading || !file}
        className="w-full bg-black text-white font-black uppercase text-sm tracking-widest py-4 mt-8 border-4 border-black hover:bg-white hover:text-black transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center shadow-[6px_6px_0px_0px_rgba(255,95,21,1)] hover:shadow-none hover:translate-x-1.5 hover:translate-y-1.5"
      >
        {isUploading ? (
          <><Loader2 className="mr-3 h-5 w-5 animate-spin" /> Uploading...</>
        ) : (
          "Upload & Register"
        )}
      </button>
    </form>
  )
}
