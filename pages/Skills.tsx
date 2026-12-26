import React from 'react';
import { Code2, Database, Globe, Wrench, BoxSelect, Terminal } from 'lucide-react';
import { personalData } from '../constants';
import { SkillCategory } from '../types';

const categoryOrder: SkillCategory[] = ['Languages', 'Frameworks', 'Cloud/DB', 'Fundamentals', 'Tools'];

function categoryIcon(cat: SkillCategory) {
  switch (cat) {
    case 'Languages': return <Code2 size={18} color="#c8f169" aria-hidden="true" />;
    case 'Frameworks': return <Globe size={18} color="#c8f169" aria-hidden="true" />;
    case 'Cloud/DB': return <Database size={18} color="#c8f169" aria-hidden="true" />;
    case 'Fundamentals': return <BoxSelect size={18} color="#c8f169" aria-hidden="true" />;
    case 'Tools': return <Terminal size={18} color="#c8f169" aria-hidden="true" />;
    default: return <Wrench size={18} color="#c8f169" aria-hidden="true" />;
  }
}

export const Skills: React.FC = () => {
  return (
    <div className="container page-head" style={{ paddingBottom: 72 }}>
      <p className="eyebrow">Capabilities</p>
      <h1 className="h1-page">Skills &amp; Technologies</h1>
      <p className="lead">
        Grouped by area without arbitrary percentage bars — just the languages, frameworks, and tools used across projects and internships.
      </p>

      <div className="grid-2" style={{ marginTop: 28 }}>
        {categoryOrder.map((category) => {
          const items = personalData.skills.filter((s) => s.category === category);
          return (
            <section key={category} className="card">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14, paddingBottom: 12, borderBottom: '1px solid var(--border)' }}>
                {categoryIcon(category)}
                <h2 style={{ margin: 0, fontSize: '1.1rem' }}>{category}</h2>
              </div>
              <div className="badge-row" style={{ marginTop: 0 }}>
                {items.map((skill) => {
                  const Icon = skill.icon;
                  return (
                    <span key={skill.name} className="tag" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 11px', color: 'var(--ink)' }}>
                      <Icon size={14} color={skill.color} aria-hidden="true" />
                      {skill.name}
                    </span>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
