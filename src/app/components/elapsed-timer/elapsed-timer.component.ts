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
    public readonly pausedAt = input<string | null>(null);
    public readonly pausedSeconds = input(0);

    private readonly now = signal(Date.now());

    public readonly elapsedSeconds = computed(() => {
        const stoppedAt = this.finishedAt() ?? this.pausedAt();
        const end = stoppedAt ? Date.parse(stoppedAt) : this.now();
        const totalSeconds = Math.floor((end - Date.parse(this.startedAt())) / 1000);

        return Math.max(0, totalSeconds - this.pausedSeconds());
    });

    public constructor() {
        const intervalId = setInterval(() => this.now.set(Date.now()), 1000);

        inject(DestroyRef).onDestroy(() => clearInterval(intervalId));
    }
}
