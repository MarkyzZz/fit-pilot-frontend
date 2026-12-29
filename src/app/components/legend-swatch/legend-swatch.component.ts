import { Component, input } from '@angular/core';
import { MuscleRole } from '@app/types';

@Component({
    selector: 'fp-legend-swatch',
    templateUrl: './legend-swatch.component.html',
    styleUrl: './legend-swatch.component.scss',
    host: {
        'aria-hidden': 'true',
        '[class.legend-swatch--secondary]': 'muscleRole() === "secondary"',
    },
})
export class LegendSwatchComponent {
    public readonly muscleRole = input.required<MuscleRole>();
}
