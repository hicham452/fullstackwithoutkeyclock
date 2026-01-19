(window as any).DevExpress = (window as any).DevExpress || {};
(window as any).DevExpress.config = { 
  suppressEvalWarning: true 
};
(window as any).DXSUPPRESSED = true;

import themes from 'devextreme/ui/themes';
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';
import { KeycloakOptions, KeycloakService } from 'keycloak-angular';


const keycloakOptions: KeycloakOptions = {
  config: {
    url: 'https://auth.angularmaroc.com',  // 🔁 your Keycloak server URL
    //url: 'http://192.168.99.51/auth',
    realm: 'paie-realm',          // 🔁 your realm name
    clientId: 'angular-app',      // 🔁 your public client ID
  },
  initOptions: {
    onLoad: 'login-required',     // force login on app load
    checkLoginIframe: false,
    pkceMethod: 'S256',
  },
  enableBearerInterceptor: true,   // 👈 important
  bearerExcludedUrls: ['/assets', '/public'],

};

export function initializeKeycloak(keycloak: KeycloakService) {
  return () => keycloak.init(keycloakOptions);
}



themes.initialized(() => {
  bootstrapApplication(AppComponent, appConfig)
    .catch((err) => console.error(err));
});
