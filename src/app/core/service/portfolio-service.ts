import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { API_URL } from '../config/api-url';
import { PortfolioRisposta, QuoteIso } from '../../models/portfolio';

@Injectable({
  providedIn: 'root'
})
export class PortfolioService {

  private http = inject(HttpClient);
  private url = inject(API_URL) + '/portfolio';

  portfolio(): Observable<PortfolioRisposta> {
    return this.http.get<PortfolioRisposta>(this.url);
  }

  quoteIso(nome: string): Observable<QuoteIso> {
    return this.http.get<QuoteIso>(`${this.url}/${encodeURIComponent(nome)}/iso`);
  }
}