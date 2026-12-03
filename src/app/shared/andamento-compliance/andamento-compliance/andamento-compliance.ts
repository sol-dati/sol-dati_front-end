import { Component, computed, input, output } from '@angular/core';
import { ProjectInterface } from '../../../models/projectInterface';


// grafico dell'andamento della compliance tag dopo tag, con griglia e linea della soglia
@Component({
  selector: 'app-andamento-compliance',
  standalone: false,
  templateUrl: './andamento-compliance.html',
  styleUrl: './andamento-compliance.css',
})
export class AndamentoCompliance {

  // tag analizzati
  storia = input.required<ProjectInterface[]>();
  soglia = input<number | null>(null);
  // id del tag cliccato
  selezionato = output<number>();

  readonly griglia = [0, 0.5, 1];

  // dimensioni del disegno: larghezza, altezza, margine
  readonly w = 640;
  readonly h = 240;
  readonly m = 40;

  // un punto per tag, dal più vecchio al più recente
  readonly punti = computed(() => {
    const soglia = this.soglia();
    const dati = [...this.storia()].reverse().filter(t => t.compliance != null);
    const passo = dati.length > 1 ? (this.w - 2 * this.m) / (dati.length - 1) : 0;

    return dati.map((tag, i) => ({
      tag,
      x: dati.length > 1 ? this.m + i * passo : this.w / 2,
      y: this.y(tag.compliance as number),
      sottoSoglia: soglia != null && (tag.compliance as number) < soglia,
    }));
  });

  readonly linea = computed(() => this.punti().map(p => `${p.x},${p.y}`).join(' '));

  //coordinata verticale; 100% in alto, 0% in basso
  y(valore: number): number {
    return this.m + (1 - valore) * (this.h - 2 * this.m);
  }
}