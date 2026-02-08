
import React from 'react';

interface EditorSectionProps {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}

const EditorSection: React.FC<EditorSectionProps> = ({ title, icon, children }) => {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden mb-6">
      <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex items-center gap-3">
        <div className="text-indigo-600">
          {icon}
        </div>
        <h2 className="font-semibold text-slate-800 text-lg">{title}</h2>
      </div>
      <div className="p-6">
        {children}
      </div>
    </div>
  );
};

export default EditorSection;
