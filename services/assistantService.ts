import { personalData } from '../constants';

/**
 * Local, deterministic Q&A assistant backed strictly by `constants.ts`.
 * Intentionally avoids calling Gemini directly from the browser so no API key
 * is ever exposed in client-side bundles. See `.env.example` for backend proxy setup.
 */
export async function answerLocally(question: string): Promise<string> {
  const q = question.toLowerCase().trim();

  // Brief yield so the UI shows a crisp typing transition without fake latency.
  await new Promise((resolve) => setTimeout(resolve, 180));

  if (!q) {
    return 'Ask about skills, projects (HOOT 2.0, ACLUB, S-TRACK, AI Background Remover, VeggieMart), experience, certificates, or contact info.';
  }

  // Specific project lookup
  for (const project of personalData.projects) {
    const shortName = project.title.split('—')[0].trim().toLowerCase();
    if (q.includes(shortName) || q.includes(project.id.replace('-', ' '))) {
      const repoLine = project.repoUrl ? `\n\nRepo: ${project.repoUrl}` : '';
      return `${project.title} (${project.category}, ${project.date}): ${project.fullDescription} Built with ${project.technologies.join(', ')}.${repoLine}`;
    }
  }

  if (q.includes('skill') || q.includes('stack') || q.includes('tech') || q.includes('language')) {
    const names = personalData.skills.map((s) => s.name).join(', ');
    return `Skills listed in this prototype include: ${names}. Open the Skills page for category groupings.`;
  }

  if (q.includes('project') || q.includes('work') || q.includes('build')) {
    const list = personalData.projects.map((p) => p.title.split('—')[0].trim()).join(', ');
    return `Featured projects in this prototype: ${list}. Visit the Projects page to filter by category or inspect details.`;
  }

  if (q.includes('experience') || q.includes('intern') || q.includes('job') || q.includes('mentor')) {
    const list = personalData.experience
      .map((e) => `${e.role} at ${e.company} (${e.duration})`)
      .join('; ');
    return `Experience timeline: ${list}.`;
  }

  if (q.includes('certif') || q.includes('aws') || q.includes('cisco') || q.includes('postman')) {
    const list = personalData.certificates.map((c) => `${c.title} (${c.issuer})`).join(', ');
    return `Certificates listed here: ${list}.`;
  }

  if (q.includes('contact') || q.includes('email') || q.includes('reach') || q.includes('hire')) {
    return `You can email ${personalData.name} at ${personalData.email}, or connect via GitHub (${personalData.socials.github}) and LinkedIn (${personalData.socials.linkedin}). Phone numbers are intentionally omitted from this public prototype.`;
  }

  if (q.includes('educat') || q.includes('college') || q.includes('degree')) {
    const edu = personalData.education.map((e) => `${e.degree} — ${e.institution} (${e.year})`).join('; ');
    return `Education: ${edu}.`;
  }

  if (q.includes('live') || q.includes('current') || q.includes('portfolio') || q.includes('api') || q.includes('gemini')) {
    return `This is an experimental prototype repo. The live portfolio is ${personalData.livePortfolioUrl}. For security, live Gemini API calls are disabled in the browser so no API key is ever exposed — this guide answers strictly from local repo data.`;
  }

  return `This offline guide answers strictly from local portfolio data (no external AI API key is bundled in the browser). Try asking about skills, projects, experience, certificates, education, or email contact.`;
}
