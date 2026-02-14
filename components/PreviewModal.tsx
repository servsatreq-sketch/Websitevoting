
import React from 'react';
import { Website } from '../types';

interface PreviewModalProps {
  website: Website | null;
  onClose: () => void;
}

const PreviewModal: React.FC<PreviewModalProps> = ({ website, onClose }) => {
  const [isLoading, setIsLoading] = React.useState(true);
  const [loadCount, setLoadCount] = React.useState(0);
  const iframeRef = React.useRef<HTMLIFrameElement>(null);

  React.useEffect(() => {
    if (website) {
      setIsLoading(true);
      setLoadCount(0);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => { document.body.style.overflow = 'auto'; };
  }, [website]);

  const handleIframeLoad = () => {
    setIsLoading(false);
    setLoadCount(prev => prev + 1);

    // CRITICAL BEHAVIOR: 
    // If the iframe loads a second time without the website.url changing, 
    // it implies the user clicked a link to navigate.
    // We close the modal to prevent navigation outside the intended page.
    if (loadCount >= 1) {
      onClose();
    }
  };

  if (!website) return null;

  return (
    <div 
      className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex flex-col animate-in fade-in duration-300"
      role="dialog"
      aria-modal="true"
    >
      {/* Header bar */}
      <div className="h-16 px-6 flex items-center justify-between bg-black/40 border-b border-white/10 shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center font-bold text-white text-sm">
            {website.id}
          </div>
          <div>
            <h2 className="text-white font-bold leading-none">{website.name}</h2>
            <p className="text-gray-400 text-[10px] mt-1 uppercase tracking-widest">{website.url}</p>
          </div>
        </div>

        <button 
          onClick={onClose}
          className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all group"
          title="Close Preview"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 group-hover:rotate-90 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Main content */}
      <div className="flex-grow relative bg-white">
        {isLoading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-50 z-10">
            <div className="w-12 h-12 border-4 border-blue-600/20 border-t-blue-600 rounded-full animate-spin mb-4"></div>
            <p className="text-gray-500 font-medium animate-pulse">Initializing Secure Preview...</p>
          </div>
        )}
        
        <iframe
          ref={iframeRef}
          src={website.url}
          onLoad={handleIframeLoad}
          className="w-full h-full border-none"
          // Sandbox attributes for security
          // allow-scripts: for interactive features
          // allow-same-origin: needed for local resource access
          // allow-forms: if landing pages have contact forms
          sandbox="allow-scripts allow-same-origin allow-forms"
          title={`Preview of ${website.name}`}
        />
      </div>

      {/* Security notice footer */}
      <div className="h-8 flex items-center justify-center bg-black text-[10px] text-gray-500 uppercase tracking-widest px-4 text-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3 mr-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
          <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
        </svg>
        Secure Sandbox Environment • Navigation outside this domain will close session
      </div>
    </div>
  );
};

export default PreviewModal;
