import { Component, computed, input, output } from '@angular/core';
import { PortfolioProgetto, QuoteIso } from '../../models/portfolio';

// griglia categorie ISO 
@Component({
  selector: 'app-griglia-iso',
  standalone: false,
  templateUrl: './griglia-iso.html',
  styleUrl: './griglia-iso.css'
})
export class GrigliaIso {

  storia = input.required<PortfolioProgetto['storia']>();
  quote = input.required<QuoteIso>();
  soglia = input<number | null>(null);
  selezionato = output<number>();
  categoriaSelezionata = output<string>();
  attiva = input<string | null>(null);

  // colonne dal tag più vecchio al più recente
  colonne = computed(() => [...this.storia()].reverse());

  // righe
  categorie = computed(() => {
    const prima = Object.values(this.quote())[0];
    return prima ? Object.keys(prima) : [];
  });

  sottoSoglia(v: number | null): boolean {
    const s = this.soglia();
    return v !== null && s !== null && v < s;
  }

  valore(tagId: number, categoria: string): number | null {
    return this.quote()[tagId]?.[categoria] ?? null;
  }

}