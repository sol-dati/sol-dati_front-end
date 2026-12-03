import { Component, inject } from '@angular/core';
import Keycloak from 'keycloak-js';

@Component({
  selector: 'app-nav',
  standalone: false,
  styleUrl: './nav.css',
  templateUrl: './nav.html',
})
export class Nav {
  private readonly keycloak = inject(Keycloak);

  logout(): void {
    this.keycloak.logout({ redirectUri: window.location.origin + '/' });
  }
}