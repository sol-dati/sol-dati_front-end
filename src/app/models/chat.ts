// messaggio della chat
export interface ChatMessaggio {
  ruolo: 'user' | 'assistant';
  testo: string;
}

export interface ChatRisposta {
  risposta: string;
}
