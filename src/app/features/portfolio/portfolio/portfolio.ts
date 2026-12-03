import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { PortfolioService } from '../../../core/service/portfolio-service';
import { PortfolioProgetto, PortfolioRisposta } from '../../../models/portfolio';

type Colonna = 'projectName' | 'compliance' | 'variazione' | 'dataUltimaAnalisi' | 'tagAnalizzati';

// visione d'insieme dei progetti analizzati, un clic su un progetto apre le sue analisi in /fact
@Component({
  selector: 'app-portfolio',
  standalone: false,
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.css',
})
export class Portfolio implements OnInit {

  private readonly portfolioService = inject(PortfolioService);
  private readonly router = inject(Router);

  dati = signal<PortfolioRisposta | null>(null);
  errore = signal(false);

  ricerca = signal('');
  soloSottoSoglia = signal(false);
  ordine = signal<{ colonna: Colonna; crescente: boolean }>({ colonna: 'projectName', crescente: true });

  // progetti filtrati e ordinati secondo le scelte dell'utente
  progetti = computed(() => {
    const dati = this.dati();
    if (!dati) {
      return [];
    }
    const testo = this.ricerca().trim().toLowerCase();
    const { colonna, crescente } = this.ordine();

    return dati.progetti
      .filter(p => !testo || p.projectName.toLowerCase().includes(testo))
      .filter(p => !this.soloSottoSoglia() || p.sottoSoglia)
      .sort((a, b) => confronta(a[colonna], b[colonna]) * (crescente ? 1 : -1));
  });

  ngOnInit(): void {
    this.portfolioService.portfolio().subscribe({
      next: resp => this.dati.set(resp),
      error: err => {
        console.error('ERRORE PORTFOLIO:', err);
        this.errore.set(true);
      },
    });
  }

  // stessa colonna: inverte il verso; colonna nuova: parte dal crescente
  ordina(colonna: Colonna): void {
    const attuale = this.ordine();
    this.ordine.set({ colonna, crescente: attuale.colonna === colonna ? !attuale.crescente : true });
  }

  // valore per aria-sort, letto dagli screen reader
  versoOrdine(colonna: Colonna): 'ascending' | 'descending' | 'none' {
    const attuale = this.ordine();
    return attuale.colonna !== colonna ? 'none' : attuale.crescente ? 'ascending' : 'descending';
  }

  // livello 2: la pagina del progetto
  apri(progetto: PortfolioProgetto): void {
    this.router.navigate(['/portfolio', progetto.projectName]);
  }

  // variazione da -1 a 1 -> punti percentuali (-0,04 -> -4)
  punti(variazione: number): number {
    return Math.round(variazione * 100);
  }
}

// confronto per l'ordinamento: i valori mancanti vanno sempre in fondo
function confronta(a: string | number | null, b: string | number | null): number {
  if (a == null || b == null) {
    return a == null ? (b == null ? 0 : 1) : -1;
  }
  return typeof a === 'string' && typeof b === 'string'
    ? a.localeCompare(b, 'it', { sensitivity: 'base' })
    : (a as number) - (b as number);
}