import { Component, ElementRef, inject, input, viewChild } from '@angular/core';
import { ChatService } from '../../../core/service/chat-service';

// assistente: pulsante in basso a destra che apre la chat; con "progetto" valorizzato risponde anche sul progetto
// lo stato sta nel ChatService: il componente si può distruggere e ricreare senza perdere la conversazione
@Component({
  selector: 'app-chat',
  standalone: false,
  templateUrl: './chat.html',
  styleUrl: './chat.css'
})
export class Chat {

  private readonly chatService = inject(ChatService);

  progetto = input<string | null>(null);

  readonly aperta = this.chatService.aperta;
  readonly messaggi = this.chatService.messaggi;
  readonly inAttesa = this.chatService.inAttesa;

  private readonly fondo = viewChild<ElementRef<HTMLElement>>('fondo');

  readonly suggerimenti = [
    'Quali progetti sono sotto soglia?',
    'Quale progetto è peggiorato di più?',
    'Su cosa devo intervenire per primo?'
  ];

  invia(testo: string): void {
    const domanda = testo.trim();
    if (!domanda || this.inAttesa()) {
      return;
    }

    // la storia inviata è quella PRIMA della nuova domanda
    const storia = this.messaggi();
    this.messaggi.update(m => [...m, { ruolo: 'user', testo: domanda }]);
    this.inAttesa.set(true);
    this.scorri();

    // la risposta finisce nel service: arriva anche se nel frattempo hai cambiato pagina
    this.chatService.chiedi(domanda, this.progetto(), storia).subscribe({
      next: r => this.aggiungiRisposta(r.risposta),
      error: () => this.aggiungiRisposta('Non riesco a rispondere in questo momento. Riprova tra poco.')
    });
  }

  nuova(): void {
    this.messaggi.set([]);
  }

  private aggiungiRisposta(testo: string): void {
    this.messaggi.update(m => [...m, { ruolo: 'assistant', testo }]);
    this.inAttesa.set(false);
    this.scorri();
  }

  // aspetta che Angular abbia disegnato il nuovo messaggio, poi scorre in fondo
  private scorri(): void {
    setTimeout(() => this.fondo()?.nativeElement.scrollIntoView({ behavior: 'smooth' }));
  }
}