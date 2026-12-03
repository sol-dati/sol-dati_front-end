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