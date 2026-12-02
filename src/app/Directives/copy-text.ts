import { Directive, input, output } from '@angular/core';

@Directive({
  selector: '[appCopyText]',
  host: {
    '(click)': 'copyText()',
  },
})
export class CopyText {
  // DirectiveAssignment FINISHED: Part 1
  appCopyText = input.required<string>();
  // Capturing clickEvent from any component that uses it
  appCopyTextCopied = output<void>();

  async copyText(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.appCopyText());
      this.appCopyTextCopied.emit();
      console.log('Copy successful');
    } catch (error) {
      console.error('Copy failed:', error);
    }
  }
}