import { Injectable, effect, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ChatMessaggio, ChatRisposta } from '../../models/chat';
import { API_URL } from '../config/api-url';

// domanda al chatbot; storia = messaggi precedenti, perché il backend non ricorda nulla
@Injectable({ providedIn: 'root' })
export class ChatService {

  private static readonly CHIAVE = 'sol-dati-chat';

  private readonly http = inject(HttpClient);
  private url = inject(API_URL) + '/chat';

  private readonly salvato = this.leggi();
  readonly aperta = signal<boolean>(this.salvato.aperta);
  readonly messaggi = signal<ChatMessaggio[]>(this.salvato.messaggi);
  readonly inAttesa = signal(false);

  constructor() {
    // ogni cambio di aperta/messaggi viene salvato
    effect(() => this.scrivi({ aperta: this.aperta(), messaggi: this.messaggi() }));
  }

  chiedi(domanda: string, progetto: string | null, storia: ChatMessaggio[]): Observable<ChatRisposta> {
    return this.http.post<ChatRisposta>(this.url, { domanda, progetto, storia });
  }

  // sessionStorage può mancare o essere pieno: in quel caso la chat funziona lo stesso, solo senza memoria
  private leggi(): { aperta: boolean; messaggi: ChatMessaggio[] } {
    try {
      const testo = sessionStorage.getItem(ChatService.CHIAVE);
      return testo ? JSON.parse(testo) : { aperta: false, messaggi: [] };
    } catch {
      return { aperta: false, messaggi: [] };
    }
  }

  private scrivi(stato: { aperta: boolean; messaggi: ChatMessaggio[] }): void {
    try {
      sessionStorage.setItem(ChatService.CHIAVE, JSON.stringify(stato));
    } catch {
      // niente memoria: non blocca la chat
    }
  }
}
