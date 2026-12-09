import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'variazione',
  standalone: false,
})
export class VariazionePipe implements PipeTransform {

  transform(valore: number | null | undefined): string {
    if (valore == null) {
      return '—';
    }
    const punti = Math.round(valore * 100);
    return punti > 0 ? `+${punti}%` : punti < 0 ? `${punti}%` : '0%';
  }
}