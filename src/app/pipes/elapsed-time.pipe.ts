import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
    name: 'elapsedTime',
})
export class ElapsedTimePipe implements PipeTransform {
    public transform(totalSeconds: number): string {
        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = String(totalSeconds % 60).padStart(2, '0');

        if (hours === 0) {
            return `${minutes}:${seconds}`;
        }

        return `${hours}:${String(minutes).padStart(2, '0')}:${seconds}`;
    }
}
