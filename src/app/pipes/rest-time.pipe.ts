import { Pipe, PipeTransform } from '@angular/core';

/** Formats a rest duration in seconds, e.g. 45 → "45 s", 60 → "1 min", 90 → "1:30 min". */
@Pipe({ name: 'restTime' })
export class RestTimePipe implements PipeTransform {
    public transform(seconds: number): string {
        if (seconds < 60) {
            return `${seconds} s`;
        }

        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;

        if (remainingSeconds === 0) {
            return `${minutes} min`;
        }

        return `${minutes}:${String(remainingSeconds).padStart(2, '0')} min`;
    }
}
