import { Component, computed, inject, input, signal } from '@angular/core';
import { PathCard } from '../path-card/path-card';
import { RouterLink } from '@angular/router';
import { SavedServices } from '../../Services/saved-services';
import { PathApi } from '../../Services/path-api';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatButtonModule } from '@angular/material/button';

@Component({
  imports: [PathCard, RouterLink,MatButtonModule],
  selector: 'app-favourites',
  styleUrl: './favourites.scss',
  templateUrl: './favourites.html',
})
export class Favourites {
    protected savedServ = inject(SavedServices);
    protected api = inject(PathApi);

    protected paths = this.api.paths;
    protected savedIds = computed(() => this.savedServ.getSavedIds());

    private snackBar = inject(MatSnackBar);

    // protected favouritePaths = computed(() => {
    //   const savedIds = new Set(this.savedIds());

    //   return this.paths.value().items.filter(path =>
    //     savedIds.has(path._id)
    //   );
    // });
    protected favouritePaths = this.api.byIds(this.savedIds);

   
    protected toggleFavourite(id: string): void {
      this.savedServ.toggle(id);

      const message = this.savedServ.isSaved(id)
        ? 'Saved!'
        : 'Removed from saved';

      this.snackBar.open(message, 'Close', {
        duration: 3000,
      });
      
    }
}
