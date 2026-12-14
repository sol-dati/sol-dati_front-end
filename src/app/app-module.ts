import { provideHttpClient, withInterceptors } from '@angular/common/http';
import {
  provideKeycloak,
  includeBearerTokenInterceptor,
  createInterceptorCondition,
  IncludeBearerTokenCondition,
  INCLUDE_BEARER_TOKEN_INTERCEPTOR_CONFIG,
  withAutoRefreshToken,
  AutoRefreshTokenService,
  UserActivityService,
} from 'keycloak-angular';
import { apiUrl, keycloakEnv } from './core/config/env';

import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Project } from './features/project/project';
import { Nav } from './shared/nav/nav';
import { Home } from './features/home/home';
import { Footer } from './shared/footer/footer';
import { ProjectSelect } from './features/project/project-select/project-select';
import { TagTable } from './features/project/tag-table/tag-table';
import { Dashboard } from './features/project/dashboard/dashboard';
import { SonarResult } from './features/project/sonar-result/sonar-result';
import { Fact } from './features/project/fact/fact';
import { KpiManuali } from './features/project/kpi-manuali/kpi-manuali';
import { AnalisiDettaglio } from './features/project/analisi-dettaglio/analisi-dettaglio';
import { PercentualePipe } from './shared/pipes/percentuale-pipe';
import { BarraCompliance } from './shared/barra-compliance/barra-compliance/barra-compliance';
import { Portfolio } from './features/portfolio/portfolio/portfolio';
import { AndamentoCompliance } from './shared/andamento-compliance/andamento-compliance/andamento-compliance';
import { VariazionePipe } from './shared/pipes/variazione-pipe';
import { PortfolioDettaglio } from './features/portfolio/portfolio-dettaglio/portfolio-dettaglio/portfolio-dettaglio';
import { GrigliaIso } from './shared/griglia-iso/griglia-iso';
import { Chat } from './shared/chat/chat/chat';

const escapeRegex = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// il token viene aggiunto solo alle chiamate verso il nostro backend
const apiCondition = createInterceptorCondition<IncludeBearerTokenCondition>({
  urlPattern: new RegExp('^' + escapeRegex(apiUrl) + '(/.*)?$', 'i'),
  bearerPrefix: 'Bearer',
});

@NgModule({
  declarations: [
    App,
    Project,
    Nav,
    Home,
    Footer,
    ProjectSelect,
    TagTable,
    Dashboard,
    SonarResult,
    Fact,
    KpiManuali,
    AnalisiDettaglio,
    PercentualePipe,
    BarraCompliance,
    Portfolio,
    AndamentoCompliance,
    VariazionePipe,
    PortfolioDettaglio,
    GrigliaIso,
    Chat,
  ],
  imports: [BrowserModule, AppRoutingModule],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideKeycloak({
  config: {
    url: keycloakEnv.url,
    realm: keycloakEnv.realm,
    clientId: keycloakEnv.clientId
  },
  initOptions: {
    onLoad: 'login-required',
    checkLoginIframe: false,
    pkceMethod: 'S256'
  },
  // rinnova il token prima che scada, anche a pagina ferma: evita che keycloak-js rifaccia il login (refresh della pagina)
  features: [
    withAutoRefreshToken({ onInactivityTimeout: 'none' })
  ],
  providers: [
    AutoRefreshTokenService,
    UserActivityService,
    { provide: INCLUDE_BEARER_TOKEN_INTERCEPTOR_CONFIG, useValue: [apiCondition] }
  ]
}),
  ],
  bootstrap: [App],
})
export class AppModule {}
