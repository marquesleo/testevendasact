import { enableProdMode } from '@angular/core';
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';

import { AppModule } from './app/app.module';
import { environment } from './environments/environment';

if (environment.production) {
 if (environment.production) {
  try {
    enableProdMode();
  }
  catch (e) {
    console.log(e);
  }
}
}

platformBrowserDynamic()
  .bootstrapModule(AppModule)
  .then(ref => {
    if (environment.production) {
      (window as any).ng = undefined;
      console.log('window.ng removido');
    }
  })
  .catch(err => console.error(err));
