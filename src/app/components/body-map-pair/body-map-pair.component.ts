import { Component, input } from '@angular/core';
import { MuscleGroup } from '@app/types';
import { BodyMapComponent } from '@app/components/body-map/body-map.component';

@Component({
    selector: 'fp-body-map-pair',
    imports: [BodyMapComponent],
    templateUrl: './body-map-pair.component.html',
    styleUrl: './body-map-pair.component.scss',
    host: {
        class: 'flex justify-center gap-4',
        inert: '',
        'aria-hidden': 'true',
    },
})
export class BodyMapPairComponent {
    public readonly selectedMuscles = input<MuscleGroup[]>([]);
    public readonly secondaryMuscles = input<MuscleGroup[]>([]);
}
