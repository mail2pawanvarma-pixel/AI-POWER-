
import React from 'react';
import { ResumeData, TemplateType } from '../types';

interface ResumePreviewProps {
  data: ResumeData;
  template: TemplateType;
}

const ResumePreview: React.FC<ResumePreviewProps> = ({ data, template }) => {
  const { personalInfo, experiences, education, skills, projects } = data;

  const getTemplateStyles = () => {
    switch (template) {
      case 'modern':
        return {
          header: "text-center pb-8 border-b-2 border-indigo-100",
          name: "text-4xl font-bold text-slate-900 tracking-tight",
          sectionTitle: "text-xs font-bold uppercase tracking-widest text-indigo-600 mb-4 flex items-center gap-2 after:content-[''] after:h-[1px] after:bg-indigo-100 after:flex-grow",
          contact: "text-sm text-slate-600 mt-2 flex justify-center gap-4 flex-wrap",
        };
      case 'classic':
        return {
          header: "pb-4 border-b border-slate-800",
          name: "text-3xl font-serif font-bold text-slate-900",
          sectionTitle: "text-lg font-serif font-bold border-b border-slate-300 pb-1 mb-3 mt-4",
          contact: "text-sm text-slate-700 mt-1",
        };
      case 'minimalist':
        return {
          header: "mb-8",
          name: "text-4xl font-light text-slate-800",
          sectionTitle: "text-sm font-medium text-slate-400 uppercase tracking-widest mb-3 mt-6",
          contact: "text-sm text-slate-500 mt-2",
        };
      default:
        return {};
    }
  };

  const styles: any = getTemplateStyles();

  return (
    <div className="resume-container bg-white w-full max-w-[210mm] min-h-[297mm] mx-auto p-12 shadow-2xl transition-all duration-300">
      {/* Header */}
      <header className={styles.header}>
        <h1 className={styles.name}>{personalInfo.fullName || 'Your Name'}</h1>
        <div className={styles.contact}>
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.location && <span>{personalInfo.location}</span>}
          {personalInfo.website && <span className="text-indigo-600">{personalInfo.website}</span>}
        </div>
      </header>

      {/* Summary */}
      {personalInfo.summary && (
        <section className="mt-6">
          <p className="text-sm text-slate-700 leading-relaxed italic">{personalInfo.summary}</p>
        </section>
      )}

      {/* Experience */}
      <section className="mt-8">
        <h2 className={styles.sectionTitle}>Experience</h2>
        <div className="space-y-6">
          {experiences.map((exp) => (
            <div key={exp.id}>
              <div className="flex justify-between items-baseline">
                <h3 className="font-bold text-slate-800">{exp.role}</h3>
                <span className="text-xs font-medium text-slate-500 uppercase">{exp.startDate} — {exp.current ? 'Present' : exp.endDate}</span>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="text-sm font-semibold text-slate-600">{exp.company}</span>
                <span className="text-xs text-slate-400">{exp.location}</span>
              </div>
              <p className="text-sm text-slate-600 mt-2 whitespace-pre-line leading-relaxed">
                {exp.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="mt-8">
        <h2 className={styles.sectionTitle}>Education</h2>
        <div className="space-y-4">
          {education.map((edu) => (
            <div key={edu.id}>
              <div className="flex justify-between items-baseline">
                <h3 className="font-bold text-slate-800">{edu.degree}</h3>
                <span className="text-xs font-medium text-slate-500 uppercase">{edu.startDate} — {edu.endDate}</span>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="text-sm text-slate-600">{edu.institution}</span>
                <span className="text-xs text-slate-400">{edu.location}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section className="mt-8">
        <h2 className={styles.sectionTitle}>Skills</h2>
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span key={skill.id} className="text-xs bg-slate-100 text-slate-700 px-2 py-1 rounded border border-slate-200">
              {skill.name} <span className="text-slate-400 ml-1">({skill.level})</span>
            </span>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ResumePreview;
