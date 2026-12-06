import manualMarkdown from './content/manual-conduta.md?raw';
import penalMarkdown from './content/codigo-penal.md?raw';
import trainingMarkdown from './content/apostila-formacao.md?raw';
import cddaMarkdown from './content/curso-desenvolvimento-acao.md?raw';

export type Article = { id: string; title: string; category: string; summary: string; content: string[]; bullets?: string[] };

const categoryFor: Record<string, string> = {
  'Comando Geral da Polícia BPM':'Início', 'Manual de Conduta Geral':'Início', 'Direito de Miranda':'Início',
  'Importância da Rádio':'Comunicação', 'Regulamentos do canal central de comunicação':'Comunicação', 'Códigos de Ocorrência':'Comunicação', 'Códigos "Q"':'Comunicação',
  'Alfabeto e Numeração Fonética':'Comunicação', 'Numeração fonética':'Comunicação', 'Guia Básico de Patrulhamento':'Comunicação', 'Níveis de Acompanhamento':'Comunicação',
  'Uso Progressivo da Força':'Uso da Força',
  'Regulamentos Básicos':'Regulamentos', 'Regulamentos Gerais':'Regulamentos', 'Regulamentos de Fardamentos':'Regulamentos', 'Regulamentos de Ocorrências':'Regulamentos', 'Apreensão Veicular':'Regulamentos',
  'Regulamentos de Ações':'Operações', 'Ações de Rua':'Operações', 'Ações Marcadas':'Operações', 'Regulamentos de Patentes':'Patentes & Equipamentos', 'Aposentadoria Compulsória':'Patentes & Equipamentos',
  'Regulamentos de Armamentos':'Patentes & Equipamentos', 'Regulamentos de Viaturas':'Patentes & Equipamentos', 'Sistema de Pontuação — REVOGADO':'Benefícios',
};

// O manual é mantido em Markdown para facilitar a edição por não desenvolvedores.
export const conductArticles: Article[] = manualMarkdown.split(/^## /m).slice(1).map(section => {
  const [heading, ...body] = section.split('\n');
  const title = heading.trim();
  const content = body.join('\n').split('\n').map(line => line.trim()).filter(Boolean).map(line => line.replace(/^>\s*/, '').replace(/^[-*]\s+/, '• '));
  return { id: title.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''), title, category: categoryFor[title] ?? 'Conduta', summary: content[0] ?? 'Conteúdo do manual de conduta.', content };
});

export type PenalArticle = { section: string; number: string; title: string; body: string[]; punishments: string[]; notes: string[] };
const firstSectionIndex = penalMarkdown.search(/^## SEÇÃO /m);
const penalHeader = penalMarkdown.slice(0, firstSectionIndex < 0 ? undefined : firstSectionIndex);
const objective = penalHeader.match(/\*\*Objetivo:\*\*\s*([^\n]+)/i)?.[1]?.trim() ?? '';
const scope = penalHeader.match(/O presente código[^\n]*/i)?.[0]?.trim() ?? '';
export const penalIntro = [objective, scope].filter(Boolean).join(' ');
const sectionHeadings = [...penalMarkdown.matchAll(/^## (SEÇÃO .+)$/gm)];
const penalSections = sectionHeadings.map((heading, index) => {
  const start = heading.index! + heading[0].length;
  const nextSection = sectionHeadings[index + 1]?.index ?? penalMarkdown.search(/^## DISPOSIÇÕES FINAIS/m);
  return heading[1] + penalMarkdown.slice(start, nextSection < 0 ? undefined : nextSection);
});
export const penalArticles: PenalArticle[] = penalSections.flatMap(section => {
  const sectionTitle = section.split('\n')[0].trim();
  return [...section.matchAll(/^### ART\.\s*(.*?)\s*[—-]\s*(.+)$/gm)].map((match, i, all) => {
    const start = match.index! + match[0].length;
    const end = all[i + 1]?.index ?? section.indexOf('## DISPOSIÇÕES FINAIS');
    const text = section.slice(start, end < 0 ? undefined : end).trim();
    const lines = text.split('\n').map(line => line.trim()).filter(Boolean);
    const punishments = lines.filter(line => /^[-*]\s*\*\*/.test(line)).map(line => line.replace(/^[-*]\s*/, '').replaceAll('**',''));
    const notes = lines.filter(line => /^\*\*Observação:\*\*/i.test(line)).map(line => line.replace(/\*\*/g,''));
    const body = lines.filter(line => !/^\*\*Punições por categoria:\*\*/i.test(line) && !/^[-*]\s*\*\*/.test(line) && !/^\*\*Observação:\*\*/i.test(line));
    return { section: sectionTitle, number: match[1].trim(), title: match[2].trim(), body, punishments, notes };
  });
});
const finalBlock = penalMarkdown.split(/^## DISPOSIÇÕES FINAIS\s*$/m)[1] ?? '';
export const penalFinal = finalBlock.split('\n').filter(line => /^\d+\./.test(line.trim())).map(line => line.trim().replace(/^\d+\.\s*/,'')); 

export type TrainingSection = { title: string; content: string[] };
export type TrainingModule = { title: string; sections: TrainingSection[] };
export const trainingModules: TrainingModule[] = trainingMarkdown.split(/^# /m).slice(1).map(module => {
  const [titleLine, ...rest] = module.split('\n');
  const title = titleLine.trim();
  const parts = rest.join('\n').split(/^## /m).filter(section => section.trim());
  const sections = parts.map(section => {
    const lines = section.split('\n');
    const hasTitle = rest.join('\n').includes('## ');
    const sectionTitle = hasTitle ? lines.shift()!.trim() : title;
    return { title: sectionTitle, content: lines.map(line => line.trim()).filter(Boolean) };
  });
  return { title, sections };
});
export const cddaModules: TrainingModule[] = cddaMarkdown.split(/^## /m).slice(1).map(module => {
  const [titleLine, ...body] = module.split('\n');
  return { title: titleLine.trim(), sections: [{ title: titleLine.trim(), content: body.map(line => line.trim()).filter(Boolean) }] };
});

export type Course = { id: string; title: string; description: string; objective: string; modules: { title: string; lessons: string[] }[] };
export const courses: Course[] = [
  {id:'basico',title:'Curso Básico Policial',description:'Fundamentos institucionais, conduta e referências iniciais para consulta.',objective:'Apresentar os fundamentos institucionais e a documentação introdutória do B.P.M.',modules:[]},
  {id:'acompanhamento',title:'Curso de Acompanhamento',description:'Procedimentos, códigos e organização das unidades durante um acompanhamento.',objective:'Reunir em um único lugar os tópicos de acompanhamento enviados para consulta.',modules:[]},
  {id:'modulacao',title:'Curso de Modulação',description:'Comunicação por rádio, códigos e estrutura das transmissões operacionais.',objective:'Reunir em um só curso os materiais de modulação e comunicação operacional.',modules:[]},
  {id:'abordagem',title:'Curso de Abordagem',description:'Funções, conduta e referências para os procedimentos de abordagem.',objective:'Apresentar os materiais de abordagem fornecidos para leitura e consulta.',modules:[]},
  {id:'cdda',title:'Curso de Desenvolvimento de Ação (CDDA)',description:'Fundamentos de movimentação, mira, comunicação e treino em ambiente de jogo.',objective:'Estudar o material como preparação para as questões da avaliação do curso. Este portal é apenas para leitura e consulta.',modules:[]},
];
