
import React, { useState, useCallback } from 'react';
import { User, Briefcase, GraduationCap, Award, Wand2, Download, Eye, FileEdit, Trash2, Plus, Sparkles, Layout } from 'lucide-react';
import { ResumeData, TemplateType, Experience, Education, Skill } from './types';
import { INITIAL_RESUME_DATA } from './constants';
import EditorSection from './components/EditorSection';
import ResumePreview from './components/ResumePreview';
import { improveSummary, improveExperience, suggestSkills } from './services/geminiService';

const App: React.FC = () => {
  const [data, setData] = useState<ResumeData>(INITIAL_RESUME_DATA);
  const [template, setTemplate] = useState<TemplateType>('modern');
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeTab, setActiveTab] = useState<'edit' | 'preview'>('edit');

  const updatePersonalInfo = (field: keyof ResumeData['personalInfo'], value: string) => {
    setData(prev => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, [field]: value }
    }));
  };

  const handleAIImproveSummary = async () => {
    if (!data.personalInfo.summary) return;
    setIsGenerating(true);
    try {
      const role = data.experiences[0]?.role || 'Professional';
      const improved = await improveSummary(data.personalInfo.summary, role);
      if (improved) updatePersonalInfo('summary', improved);
    } catch (err) {
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  const addExperience = () => {
    const newExp: Experience = {
      id: Date.now().toString(),
      company: '',
      role: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      description: '',
    };
    setData(prev => ({ ...prev, experiences: [...prev.experiences, newExp] }));
  };

  const updateExperience = (id: string, field: keyof Experience, value: any) => {
    setData(prev => ({
      ...prev,
      experiences: prev.experiences.map(exp => exp.id === id ? { ...exp, [field]: value } : exp)
    }));
  };

  const deleteExperience = (id: string) => {
    setData(prev => ({
      ...prev,
      experiences: prev.experiences.filter(exp => exp.id !== id)
    }));
  };

  const handleAIImproveExperience = async (id: string) => {
    const exp = data.experiences.find(e => e.id === id);
    if (!exp || !exp.description) return;
    setIsGenerating(true);
    try {
      const improved = await improveExperience(exp.description, exp.role);
      if (improved) updateExperience(id, 'description', improved);
    } catch (err) {
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  const addEducation = () => {
    const newEdu: Education = {
      id: Date.now().toString(),
      institution: '',
      degree: '',
      location: '',
      startDate: '',
      endDate: '',
    };
    setData(prev => ({ ...prev, education: [...prev.education, newEdu] }));
  };

  const deleteEducation = (id: string) => {
    setData(prev => ({ ...prev, education: prev.education.filter(edu => edu.id !== id) }));
  };

  const addSkill = (name: string = '') => {
    const newSkill: Skill = { id: Date.now().toString(), name, level: 'Intermediate' };
    setData(prev => ({ ...prev, skills: [...prev.skills, newSkill] }));
  };

  const deleteSkill = (id: string) => {
    setData(prev => ({ ...prev, skills: prev.skills.filter(s => s.id !== id) }));
  };

  const handleAISuggestSkills = async () => {
    const role = data.experiences[0]?.role;
    if (!role) return;
    setIsGenerating(true);
    try {
      const skills = await suggestSkills(role);
      skills.forEach(s => addSkill(s));
    } catch (err) {
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="no-print bg-white border-b border-slate-200 px-6 py-4 flex justify-between items-center sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="bg-indigo-600 p-2 rounded-lg text-white">
            <Award size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900 leading-tight">ElevateCV</h1>
            <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">AI Resume Architect</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex bg-slate-100 p-1 rounded-lg">
            <button 
              onClick={() => setActiveTab('edit')}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-sm font-medium transition-all ${activeTab === 'edit' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              <FileEdit size={16} /> Edit
            </button>
            <button 
              onClick={() => setActiveTab('preview')}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-sm font-medium transition-all ${activeTab === 'preview' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              <Eye size={16} /> Preview
            </button>
          </div>

          <button 
            onClick={handlePrint}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 transition-all shadow-md active:scale-95"
          >
            <Download size={18} /> Download PDF
          </button>
        </div>
      </header>

      <main className="flex-grow flex flex-col md:flex-row bg-slate-50 overflow-hidden h-[calc(100vh-73px)]">
        {/* Editor Sidebar */}
        <div className={`no-print w-full md:w-[45%] overflow-y-auto p-6 transition-all duration-300 ${activeTab === 'preview' ? 'hidden md:block' : 'block'}`}>
          <div className="max-w-2xl mx-auto space-y-6">
            
            {/* Template Selector */}
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm mb-6 flex items-center justify-between">
              <div className="flex items-center gap-2 text-slate-600">
                <Layout size={20} />
                <span className="font-semibold text-sm">Select Template:</span>
              </div>
              <div className="flex gap-2">
                {(['modern', 'classic', 'minimalist'] as TemplateType[]).map((t) => (
                  <button
                    key={t}
                    onClick={() => setTemplate(t)}
                    className={`px-3 py-1.5 rounded-md text-xs font-bold capitalize transition-all border ${template === t ? 'bg-indigo-50 border-indigo-200 text-indigo-700' : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'}`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Personal Info */}
            <EditorSection title="Personal Information" icon={<User size={20} />}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Full Name</label>
                  <input 
                    className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-slate-700" 
                    value={data.personalInfo.fullName}
                    onChange={(e) => updatePersonalInfo('fullName', e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Email</label>
                  <input 
                    className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-slate-700" 
                    value={data.personalInfo.email}
                    onChange={(e) => updatePersonalInfo('email', e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Phone</label>
                  <input 
                    className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-slate-700" 
                    value={data.personalInfo.phone}
                    onChange={(e) => updatePersonalInfo('phone', e.target.value)}
                  />
                </div>
                <div className="col-span-2">
                  <div className="flex justify-between items-center mb-1">
                    <label className="block text-xs font-bold text-slate-500 uppercase">Professional Summary</label>
                    <button 
                      onClick={handleAIImproveSummary}
                      disabled={isGenerating || !data.personalInfo.summary}
                      className="text-[10px] font-bold text-indigo-600 flex items-center gap-1 hover:text-indigo-800 disabled:opacity-50"
                    >
                      <Sparkles size={12} /> IMPROVE WITH AI
                    </button>
                  </div>
                  <textarea 
                    rows={4}
                    className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-slate-700 text-sm" 
                    value={data.personalInfo.summary}
                    onChange={(e) => updatePersonalInfo('summary', e.target.value)}
                    placeholder="Describe your career highlights and goals..."
                  />
                </div>
              </div>
            </EditorSection>

            {/* Experience */}
            <EditorSection title="Work Experience" icon={<Briefcase size={20} />}>
              <div className="space-y-8">
                {data.experiences.map((exp) => (
                  <div key={exp.id} className="relative p-4 border border-slate-100 rounded-xl bg-slate-50/50 group">
                    <button 
                      onClick={() => deleteExperience(exp.id)}
                      className="absolute -top-2 -right-2 bg-white text-rose-500 p-1.5 rounded-full shadow-sm opacity-0 group-hover:opacity-100 transition-opacity border border-rose-100 hover:bg-rose-50"
                    >
                      <Trash2 size={14} />
                    </button>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="col-span-2 md:col-span-1">
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Job Title</label>
                        <input 
                          className="w-full px-3 py-1.5 rounded border border-slate-200 text-sm" 
                          value={exp.role}
                          onChange={(e) => updateExperience(exp.id, 'role', e.target.value)}
                        />
                      </div>
                      <div className="col-span-2 md:col-span-1">
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Company</label>
                        <input 
                          className="w-full px-3 py-1.5 rounded border border-slate-200 text-sm" 
                          value={exp.company}
                          onChange={(e) => updateExperience(exp.id, 'company', e.target.value)}
                        />
                      </div>
                      <div className="col-span-1">
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Start Date</label>
                        <input 
                          type="month"
                          className="w-full px-3 py-1.5 rounded border border-slate-200 text-sm" 
                          value={exp.startDate}
                          onChange={(e) => updateExperience(exp.id, 'startDate', e.target.value)}
                        />
                      </div>
                      <div className="col-span-1">
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">End Date</label>
                        <input 
                          type="month"
                          disabled={exp.current}
                          className="w-full px-3 py-1.5 rounded border border-slate-200 text-sm disabled:bg-slate-100" 
                          value={exp.endDate}
                          onChange={(e) => updateExperience(exp.id, 'endDate', e.target.value)}
                        />
                      </div>
                      <div className="col-span-2 flex items-center gap-2">
                        <input 
                          type="checkbox" 
                          id={`current-${exp.id}`}
                          checked={exp.current}
                          onChange={(e) => updateExperience(exp.id, 'current', e.target.checked)}
                        />
                        <label htmlFor={`current-${exp.id}`} className="text-xs font-medium text-slate-600">I currently work here</label>
                      </div>
                      <div className="col-span-2">
                        <div className="flex justify-between items-center mb-1">
                          <label className="block text-xs font-bold text-slate-500 uppercase">Responsibilities & Achievements</label>
                          <button 
                            onClick={() => handleAIImproveExperience(exp.id)}
                            disabled={isGenerating || !exp.description}
                            className="text-[10px] font-bold text-indigo-600 flex items-center gap-1 hover:text-indigo-800 disabled:opacity-50"
                          >
                            <Sparkles size={12} /> ENHANCE BULLETS
                          </button>
                        </div>
                        <textarea 
                          rows={4}
                          className="w-full px-3 py-1.5 rounded border border-slate-200 text-sm font-mono" 
                          value={exp.description}
                          onChange={(e) => updateExperience(exp.id, 'description', e.target.value)}
                          placeholder="List your key contributions..."
                        />
                      </div>
                    </div>
                  </div>
                ))}
                <button 
                  onClick={addExperience}
                  className="w-full py-3 border-2 border-dashed border-slate-200 rounded-xl text-slate-400 font-bold text-sm flex items-center justify-center gap-2 hover:border-indigo-300 hover:text-indigo-400 transition-all bg-white/50"
                >
                  <Plus size={18} /> Add Experience
                </button>
              </div>
            </EditorSection>

            {/* Education */}
            <EditorSection title="Education" icon={<GraduationCap size={20} />}>
               <div className="space-y-6">
                {data.education.map((edu) => (
                  <div key={edu.id} className="relative p-4 border border-slate-100 rounded-xl bg-slate-50/50 group">
                    <button 
                      onClick={() => deleteEducation(edu.id)}
                      className="absolute -top-2 -right-2 bg-white text-rose-500 p-1.5 rounded-full shadow-sm opacity-0 group-hover:opacity-100 transition-opacity border border-rose-100 hover:bg-rose-50"
                    >
                      <Trash2 size={14} />
                    </button>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="col-span-2">
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Institution</label>
                        <input 
                          className="w-full px-3 py-1.5 rounded border border-slate-200 text-sm" 
                          value={edu.institution}
                          onChange={(e) => setData(prev => ({
                            ...prev,
                            education: prev.education.map(ed => ed.id === edu.id ? { ...ed, institution: e.target.value } : ed)
                          }))}
                        />
                      </div>
                      <div className="col-span-2">
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Degree</label>
                        <input 
                          className="w-full px-3 py-1.5 rounded border border-slate-200 text-sm" 
                          value={edu.degree}
                          onChange={(e) => setData(prev => ({
                            ...prev,
                            education: prev.education.map(ed => ed.id === edu.id ? { ...ed, degree: e.target.value } : ed)
                          }))}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Start Year</label>
                        <input 
                          className="w-full px-3 py-1.5 rounded border border-slate-200 text-sm" 
                          value={edu.startDate}
                          onChange={(e) => setData(prev => ({
                            ...prev,
                            education: prev.education.map(ed => ed.id === edu.id ? { ...ed, startDate: e.target.value } : ed)
                          }))}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">End Year</label>
                        <input 
                          className="w-full px-3 py-1.5 rounded border border-slate-200 text-sm" 
                          value={edu.endDate}
                          onChange={(e) => setData(prev => ({
                            ...prev,
                            education: prev.education.map(ed => ed.id === edu.id ? { ...ed, endDate: e.target.value } : ed)
                          }))}
                        />
                      </div>
                    </div>
                  </div>
                ))}
                <button 
                  onClick={addEducation}
                  className="w-full py-3 border-2 border-dashed border-slate-200 rounded-xl text-slate-400 font-bold text-sm flex items-center justify-center gap-2 hover:border-indigo-300 hover:text-indigo-400 transition-all bg-white/50"
                >
                  <Plus size={18} /> Add Education
                </button>
              </div>
            </EditorSection>

            {/* Skills */}
            <EditorSection title="Skills" icon={<Wand2 size={20} />}>
              <div className="mb-4 flex justify-between items-center">
                <span className="text-xs text-slate-500 italic">Add technical or soft skills</span>
                <button 
                  onClick={handleAISuggestSkills}
                  disabled={isGenerating || data.experiences.length === 0}
                  className="text-[10px] font-bold text-indigo-600 flex items-center gap-1 hover:text-indigo-800 disabled:opacity-50"
                >
                  <Sparkles size={12} /> SUGGEST SKILLS
                </button>
              </div>
              <div className="flex flex-wrap gap-2 mb-4">
                {data.skills.map((skill) => (
                  <div key={skill.id} className="flex items-center gap-2 bg-indigo-50 text-indigo-700 pl-3 pr-1 py-1 rounded-full border border-indigo-100 text-xs font-semibold">
                    {skill.name}
                    <button 
                      onClick={() => deleteSkill(skill.id)}
                      className="bg-indigo-200/50 p-1 rounded-full hover:bg-indigo-200"
                    >
                      <Trash2 size={10} />
                    </button>
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <input 
                  id="skill-input"
                  placeholder="e.g. Project Management"
                  className="flex-grow px-3 py-1.5 rounded border border-slate-200 text-sm outline-none focus:ring-1 focus:ring-indigo-500"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      const val = (e.target as HTMLInputElement).value;
                      if (val) {
                        addSkill(val);
                        (e.target as HTMLInputElement).value = '';
                      }
                    }
                  }}
                />
                <button 
                  onClick={() => {
                    const input = document.getElementById('skill-input') as HTMLInputElement;
                    if (input.value) {
                      addSkill(input.value);
                      input.value = '';
                    }
                  }}
                  className="bg-slate-800 text-white px-3 py-1.5 rounded text-xs font-bold hover:bg-slate-900"
                >
                  ADD
                </button>
              </div>
            </EditorSection>
          </div>
        </div>

        {/* Live Preview Pane */}
        <div className={`flex-grow overflow-y-auto bg-slate-200 p-8 transition-all duration-300 ${activeTab === 'edit' ? 'hidden md:block' : 'block'}`}>
          <div className="max-w-[210mm] mx-auto sticky top-0">
             {isGenerating && (
                <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px] z-50 flex flex-col items-center justify-center rounded-lg shadow-inner">
                  <div className="relative w-16 h-16">
                    <div className="absolute top-0 left-0 w-full h-full border-4 border-indigo-200 rounded-full"></div>
                    <div className="absolute top-0 left-0 w-full h-full border-4 border-indigo-600 rounded-full border-t-transparent animate-spin"></div>
                  </div>
                  <p className="mt-4 text-indigo-700 font-bold text-sm tracking-widest animate-pulse">AI AT WORK...</p>
                </div>
              )}
            <ResumePreview data={data} template={template} />
          </div>
        </div>
      </main>

      {/* Footer Mobile Toggle */}
      <footer className="no-print md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-6 py-3 flex justify-between items-center z-50">
        <button 
          onClick={() => setActiveTab('edit')}
          className={`flex-grow py-2 text-sm font-bold flex flex-col items-center gap-1 ${activeTab === 'edit' ? 'text-indigo-600' : 'text-slate-400'}`}
        >
          <FileEdit size={20} /> Edit
        </button>
        <button 
          onClick={() => setActiveTab('preview')}
          className={`flex-grow py-2 text-sm font-bold flex flex-col items-center gap-1 ${activeTab === 'preview' ? 'text-indigo-600' : 'text-slate-400'}`}
        >
          <Eye size={20} /> Preview
        </button>
      </footer>
    </div>
  );
};

export default App;
