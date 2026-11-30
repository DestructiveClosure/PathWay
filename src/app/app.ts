import { Component, computed, inject, signal } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { PathService } from './Services/path-service';
import { LoadingService } from './Services/loading-service';
import { ErrorService } from './Services/error-service';
import { SavedServices } from './Services/saved-services';
import {MatToolbarModule} from '@angular/material/toolbar';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';

// Adding imports for BreakpointObserver

import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import {MatSidenavModule} from "@angular/material/sidenav";
import { MatListModule } from '@angular/material/list';
import { MatButtonModule } from '@angular/material/button'
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  imports: [
    MatToolbarModule, 
    RouterOutlet, 
    RouterLink, 
    RouterLinkActive, 
    MatCheckboxModule, 
    MatIconModule,
    MatTooltipModule,
    MatSidenavModule,
    MatListModule,
    MatButtonModule
  ],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html'
})
export class App {
  protected readonly title = signal('DBZ Characters');
  protected pathServ = inject(PathService);
  protected loading = inject(LoadingService);
  protected errorServ = inject(ErrorService);
  protected savedServ = inject(SavedServices);
  protected guard = this.pathServ.guardEnabled;
  private snackBar = inject(MatSnackBar);

  // Injecting breakpointObserver
  private breakpointObserver = inject(BreakpointObserver);

  toggleLock(){
    this.pathServ.toggleGuard();
    const message = this.pathServ.guardEnabled()
      ? 'Editing unlocked!'
      : 'Editing locked!';

    this.snackBar.open(message, 'Close', {
      duration: 3000
    });
  }
  protected favouriteLength = computed(
    () => this.savedServ.getSavedIds().length
  );
  /*
  Breakpoint Observer
  observe() - watches whether the screen matches
  .pipe(map) extracts the matched props
  result.matches gives us a boolean result

  https://next.angular.dev/api/core/rxjs-interop/toSignal

  toSignal converts the observable with two arguments, the source and any options such as initialValue or requireSync
  */

  protected isHandset = toSignal(
    this.breakpointObserver.observe(Breakpoints.Handset).pipe(map(result => result.matches)),
    {
      initialValue: false
    }
  )

  // favouriteLength = this.pathServ.favouriteCount;

}
