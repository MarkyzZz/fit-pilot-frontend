import { Component, input } from '@angular/core';
import { EstimatedMinutesPipe, MuscleListPipe, TotalSetsPipe } from '@app/pipes';
import { WorkoutResponse } from '@app/types';
import { BodyMapPairComponent } from '@app/components/body-map-pair/body-map-pair.component';
import { LegendSwatchComponent } from '@app/components/legend-swatch/legend-swatch.component';

@Component({
    selector: 'fp-workout-summary',
    imports: [BodyMapPairComponent, LegendSwatchComponent, TotalSetsPipe, EstimatedMinutesPipe, MuscleListPipe],
    templateUrl: './workout-summary.component.html',
    styleUrl: './workout-summary.component.scss',
    host: {
        class: 'flex flex-col gap-4',
    },
})
export class WorkoutSummaryComponent {
    public readonly workout = input.required<WorkoutResponse>();
}
