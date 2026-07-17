export type Category='HR'|'React'|'JavaScript'|'TypeScript'|'HTML'|'CSS'|'Architecture'|'Quality'|'System Design'|'Leadership';
export type Question={id:string;category:Category;level:'Middle+'|'Senior'|'Lead'|'Оба';question:string;short:string;answer:string[];redFlags:string[];keywords:string[];mnemonic?:string;followUp?:string[]};
export type Term={term:string;full:string;ru:string;explanation:string;example:string;group:string};
export type Skill={name:string;items:string[];senior:string};
export type CodeExample={id:string;group:string;title:string;level:'Base'|'Senior'|'Lead';why:string;code:string;notes:string[]};
export type TechLayer={name:string;goal:string;items:string[];lead:string};
