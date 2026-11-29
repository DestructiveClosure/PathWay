// import { Directive, input, output } from '@angular/core';

// @Directive({
//   selector: '[appConfirm]',
//   host: {
//     '(click)': 'onClick()',
//   },
// })
// export class AppConfirm {

//   // FINISHED: Part 2 - DirectiveAssignment Step 1 - * Creating directive
//   appConfirm = input.required<string>();
//   confirmed = output<void>();

//   onClick(): void {
//     if (window.confirm(this.appConfirm())) {
//       this.confirmed.emit();
//     }
//   }
// }

import { Directive, inject, input, output } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialog } from '../Confirm-Dialog/confirm-dialog';

// <button appConfirm="Delete this brewery?" (confirmed)="remove(b.id)">
// The click opens a Material dialog. (confirmed) only fires if the user picks Delete.

@Directive({
  selector: '[appConfirm]',
  host: { '(click)': 'ask()' },
})
export class AppConfirm {
  message = input.required<string>({ alias: 'appConfirm' });
  confirmed = output<void>();

  private dialog = inject(MatDialog);

  ask(): void {
    this.dialog
      .open(ConfirmDialog, { data: { message: this.message() } })
      .afterClosed()
      .subscribe((ok) => {
        if (ok) this.confirmed.emit();
      });
  }
}