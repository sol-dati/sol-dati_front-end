import { Component, computed, inject, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { catchError, distinctUntilChanged, filter, map, of, switchMap } from 'rxjs';
import { PortfolioService } from '../../../../core/service/portfolio-service';
import { DashboardService } from '../../../../core/service/dashboard-service'; // ADATTA il percorso se diverso
import { QuoteIso } from '../../../../models/portfolio';
import { IssueKpi } from '../../../../models/issue';


// pagina di un progetto: numeri, andamento della compliance, categorie ISO nel tempo e KPI fuori soglia dell'ultimo tag
@Component({
  selector: 'app-portfolio-dettaglio',
  standalone: false,
  templateUrl: './portfolio-dettaglio.html',
  styleUrl: './portfolio-dettaglio.css',
})
export class PortfolioDettaglio {

  private readonly portfolioService = inject(PortfolioService);
  private readonly dashboardService = inject(DashboardService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly errore = signal(false);

  // categoria scelta nella griglia: filtra la tabella dei KPI fuori soglia (null = tutte)
  readonly categoriaFiltro = signal<string | null>(null);

  // nome del progetto
  readonly nome = toSignal(this.route.paramMap.pipe(map(p => p.get('nome') ?? '')), { initialValue: '' });

  // contiene la storia e la soglia di ogni progetto
  private readonly risposta = toSignal(
    this.portfolioService.portfolio().pipe(
      catchError(err => {
        console.error('ERRORE PORTFOLIO:', err);
        this.errore.set(true);
        return of(null);
      })),
    { initialValue: null });

  // quote delle categorie ISO per ogni tag del progetto (griglia)
  readonly quoteIso = toSignal(
    toObservable(this.nome).pipe(
      switchMap(nome => this.portfolioService.quoteIso(nome).pipe(catchError(() => of({} as QuoteIso))))
    ),
    { initialValue: {} as QuoteIso }
  );

  readonly caricato = computed(() => this.risposta() != null);
  readonly soglia = computed(() => this.risposta()?.soglia ?? null);
  readonly progetto = computed(() => this.risposta()?.progetti.find(p => p.projectName === this.nome()) ?? null);

  // KPI fuori soglia dell'ultimo tag; deve stare DOPO progetto, che usa
  readonly fuoriSoglia = toSignal(
    toObservable(this.progetto).pipe(
      map(p => p?.ultimoTagId),
      filter((id): id is number => id != null),
      distinctUntilChanged(),
      switchMap(id => this.dashboardService.kpiFuoriSoglia(id).pipe(catchError(() => of([] as IssueKpi[]))))
    ),
    { initialValue: [] as IssueKpi[] }
  );

  // righe mostrate: tutte, o solo quelle della categoria scelta
  readonly kpiVisibili = computed(() => {
    const c = this.categoriaFiltro();
    return c ? this.fuoriSoglia().filter(k => k.isoDescrizione === c) : this.fuoriSoglia();
  });

  // l'analisi del tag nella pagina esistente
  apriTag(tagId: number): void {
    this.router.navigate(['/fact'], { queryParams: { progetto: this.nome(), tag: tagId } });
  }

  // secondo clic sulla stessa categoria: filtro tolto
  filtraCategoria(c: string): void {
    this.categoriaFiltro.update(attuale => attuale === c ? null : c);
  }

  // soglie in forma leggibile: "= x", "min – max", "≥ min", "≤ max"
  target(k: IssueKpi): string {
    if (k.sogliaMin != null && k.sogliaMax != null) {
      return k.sogliaMin === k.sogliaMax ? `= ${k.sogliaMin}` : `${k.sogliaMin} – ${k.sogliaMax}`;
    }
    if (k.sogliaMin != null) return `≥ ${k.sogliaMin}`;
    if (k.sogliaMax != null) return `≤ ${k.sogliaMax}`;
    return '—';
  }
}