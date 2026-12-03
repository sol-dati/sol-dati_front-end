import { Component, input } from '@angular/core';

// barra orizzontale della compliance
@Component({
  selector: 'app-barra-compliance',
  standalone: false,
  templateUrl: './barra-compliance.html',
  styleUrl: './barra-compliance.css',
})
export class BarraCompliance {
  valore = input.required<number>();
  sottoSoglia = input(false);
}