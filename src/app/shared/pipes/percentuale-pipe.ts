import { Pipe, PipeTransform } from '@angular/core';
@Pipe({
  name: 'percentuale',
  standalone: false,
})
export class PercentualePipe implements PipeTransform {

  transform(valore: number | null | undefined): number | null {
    if (valore == null) {
      return null;
    }
    // prima arrotonda a due decimali, poi tronca
    return Math.floor(Math.round(valore * 10000) / 100);
  }
}