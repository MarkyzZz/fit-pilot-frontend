import { Component, computed, DestroyRef, inject, input, signal } from '@angular/core';
import { ElapsedTimePipe } from '@app/pipes';

@Component({
    selector: 'fp-elapsed-timer',
    imports: [ElapsedTimePipe],
    templateUrl: './elapsed-timer.component.html',
    styleUrl: './elapsed-timer.component.scss',
    host: {
        role: 'timer',
        class: 'tabular-nums',
    },
})
export class ElapsedTimerComponent {
    public readonly startedAt = input.required<string>();
    public readonly finishedAt = input<string | null>(null);

    private readonly now = signal(Date.now());

    public readonly elapsedSeconds = computed(() => {
        const finishedAt = this.finishedAt();
        const end = finishedAt ? Date.parse(finishedAt) : this.now();

        return Math.max(0, Math.floor((end - Date.parse(this.startedAt())) / 1000));
    });

    public constructor() {
        const intervalId = setInterval(() => this.now.set(Date.now()), 1000);

        inject(DestroyRef).onDestroy(() => clearInterval(intervalId));
    }
}
