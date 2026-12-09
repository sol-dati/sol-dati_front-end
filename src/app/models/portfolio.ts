import { ProjectInterface } from './projectInterface';

// ultimo tag analizzato e la sua storia
export interface PortfolioProgetto {
  projectName: string;
  ultimoTagId: number;
  ultimoTag: string;
  dataUltimaAnalisi: string | null;
  compliance: number;
  variazione: number | null;
  sottoSoglia: boolean;
  tagAnalizzati: number;
  storia: ProjectInterface[];
  variazioneDalPrimo: number | null;
}

// risposta di get /portfolio
export interface PortfolioRisposta {
  numeroProgetti: number;
  complianceMedia: number | null;
  sottoSoglia: number;
  daAnalizzare: number;
  soglia: number;
  progetti: PortfolioProgetto[];
}

// % kpi entro soglia per categoria: nome categoria -> quota da 0 a 1
export interface QuoteCategorie {
  [categoria: string]: number;
}

// quote per tag
export interface QuoteIso {
  [tagId: string]: QuoteCategorie;
}