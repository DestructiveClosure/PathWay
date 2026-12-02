import { Service, signal } from '@angular/core';

@Service()
export class GuardPref {
    readonly storageKey = 'guard-status';

    readonly guardEnabled = signal(this.load());

    toggle(): void {
        const enabled = !this.guardEnabled();
        this.guardEnabled.set(enabled);

        try {
            localStorage.setItem(this.storageKey, JSON.stringify(enabled));
        } catch {
        
        }
    }

    private load(): boolean {
        try {
            return JSON.parse(localStorage.getItem(this.storageKey) ?? 'true') === true;
        } catch {
            return true;
        }
    }
}
