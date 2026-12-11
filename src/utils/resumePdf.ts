import { PROFILE, PROJECTS, SKILLS } from '../data/profile';

/**
 * Escapes PDF string literals cleanly.
 */
function pdfEscape(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)')
    .replace(/[^\x20-\x7E]/g, ' ');
}

/**
 * Wraps text into lines within a maximum character width.
 */
function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += ` ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

/**
 * Generates a clean, valid single-page PDF 1.4 resume document strictly from
 * Rudra Pratap's verified profile data and triggers a browser file download.
 */
export function downloadVerifiedResumePdf(): void {
  const commands: string[] = [];
  let y = 742;
  const left = 54;
  const right = 558;

  const drawText = (
    text: string,
    x: number,
    yPos: number,
    size: number,
    font: 'F1' | 'F2' = 'F1',
    gray = 0.08
  ) => {
    commands.push(
      `BT /${font} ${size} Tf ${gray.toFixed(2)} g 1 0 0 1 ${x} ${yPos} Tm (${pdfEscape(text)}) Tj ET`
    );
  };

  const drawRule = (yPos: number, gray = 0.82) => {
    commands.push(
      `${gray.toFixed(2)} G 0.6 w ${left} ${yPos} m ${right} ${yPos} l S`
    );
  };

  const sectionHeading = (title: string) => {
    y -= 14;
    drawText(title.toUpperCase(), left, y, 9.5, 'F2', 0.35);
    y -= 6;
    drawRule(y, 0.84);
    y -= 15;
  };

  // Header
  drawText(PROFILE.name, left, y, 22, 'F2', 0.05);
  y -= 18;
  drawText(PROFILE.role, left, y, 11, 'F1', 0.28);
  y -= 14;
  drawText(
    `${PROFILE.location}  |  ${PROFILE.email}`,
    left,
    y,
    9.2,
    'F1',
    0.34
  );
  y -= 13;
  drawText(
    `GitHub: ${PROFILE.githubUrl}  |  LinkedIn: ${PROFILE.linkedinUrl}`,
    left,
    y,
    8.8,
    'F1',
    0.38
  );
  y -= 10;
  drawRule(y, 0.15);

  // Summary
  sectionHeading('Profile');
  const summaryLines = wrapText(PROFILE.heroStatement, 88);
  for (const line of summaryLines) {
    drawText(line, left, y, 10, 'F1', 0.14);
    y -= 14;
  }

  // Education
  sectionHeading('Education');
  drawText(PROFILE.degree, left, y, 10.5, 'F2', 0.08);
  drawText(`Expected ${PROFILE.expectedGraduation}`, 476, y, 9.5, 'F1', 0.35);
  y -= 14;
  drawText(
    `${PROFILE.institutionFull} — ${PROFILE.academicLevel}`,
    left,
    y,
    9.5,
    'F1',
    0.26
  );
  y -= 12;

  // Technical Skills
  sectionHeading('Technical Skills & Interests');
  const languages = SKILLS.filter((s) => s.category === 'Languages').map((s) => s.name).join(', ');
  const web = ['React', 'HTML', 'CSS', 'JavaScript', 'Frontend Development', 'Backend Development', 'SQL'].join(', ');
  const platforms = SKILLS.filter((s) => s.category === 'Tools').map((s) => s.name).join(', ');
  const interests = SKILLS.filter((s) => s.category === 'Interests').map((s) => s.name).join(', ');

  drawText(`Languages & Core:  ${languages}, HTML, CSS, SQL`, left, y, 9.6, 'F1', 0.14);
  y -= 13.5;
  drawText(`Frameworks & Web:  ${web}`, left, y, 9.6, 'F1', 0.14);
  y -= 13.5;
  drawText(`Tools & Platforms:  ${platforms}`, left, y, 9.6, 'F1', 0.14);
  y -= 13.5;
  drawText(`Areas of Interest:  ${interests}`, left, y, 9.6, 'F1', 0.14);
  y -= 10;

  // Selected Projects
  sectionHeading('Selected Projects');
  for (const project of PROJECTS) {
    drawText(`${project.title} — ${project.subtitle}`, left, y, 10.5, 'F2', 0.08);
    drawText(project.deploymentHost, 488, y, 9, 'F1', 0.38);
    y -= 13;
    drawText(`Live: ${project.liveUrl}`, left, y, 9, 'F1', 0.32);
    y -= 13;
    const descLines = wrapText(project.shortDescription, 90);
    for (const line of descLines) {
      drawText(line, left, y, 9.5, 'F1', 0.16);
      y -= 13;
    }
    const techLine = `Technologies: ${project.technologies.join(' · ')}`;
    drawText(techLine, left, y, 9, 'F1', 0.34);
    y -= 17;
  }

  // Hackathons & Certifications
  sectionHeading('Hackathons & Certifications');
  const certEntries = [
    {
      title: 'Smart India Internal Hackathon 2026 — Shortlisted Participant (Team FIELDNERVE_S9N6)',
      meta: '06 Oct 2026',
      note: 'MoE Innovation Cell & AICTE — Certificate of Recognition for Kisan Mandi procurement solution.',
    },
    {
      title: 'Introduction to Generative AI Studio — Google Cloud / Simplilearn SkillUp',
      meta: '12 Sep 2026',
      note: 'Declaration of Completion (Certificate Code: 10725552).',
    },
    {
      title: 'Hackfest 2026 — OSEN, Craftora & Google Developer Group',
      meta: '28 Oct 2026',
      note: 'Certificate of Participation (ID: VAS5-KPNH-WAC2-NZ7Z).',
    },
  ];

  for (const cert of certEntries) {
    drawText(cert.title, left, y, 9.6, 'F2', 0.1);
    drawText(cert.meta, 496, y, 8.8, 'F1', 0.35);
    y -= 12.5;
    drawText(cert.note, left, y, 9, 'F1', 0.22);
    y -= 15;
  }

  const streamContent = commands.join('\n');

  // Assemble minimal valid PDF 1.4 binary structure
  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj',
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj',
    `6 0 obj\n<< /Length ${streamContent.length} >>\nstream\n${streamContent}\nendstream\nendobj`,
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];

  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += `${obj}\n`;
  }

  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }

  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  const blob = new Blob([pdf], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Rudra_Pratap_Resume.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}
