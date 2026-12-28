import { Component, computed, input, output } from '@angular/core';
import { BODY_MAP_REGIONS, BODY_SILHOUETTE_PATHS, MUSCLE_GROUP_LABELS } from '@app/constants';
import { BodyView, MuscleGroup } from '@app/types';

@Component({
    selector: 'fp-body-map',
    templateUrl: './body-map.component.html',
    styleUrl: './body-map.component.scss',
})
export class BodyMapComponent {
    public readonly view = input<BodyView>('front');
    public readonly selectedMuscles = input<MuscleGroup[]>([]);
    public readonly secondaryMuscles = input<MuscleGroup[]>([]);

    public readonly muscleToggle = output<MuscleGroup>();

    public readonly silhouettePaths = BODY_SILHOUETTE_PATHS;
    public readonly labels = MUSCLE_GROUP_LABELS;
    public readonly regions = computed(() => BODY_MAP_REGIONS.filter((region) => region.view === this.view()));
    public readonly title = computed(() => `Muscle map, ${this.view()} view`);

    public isSelected(muscle: MuscleGroup): boolean {
        return this.selectedMuscles().includes(muscle);
    }

    public isSecondary(muscle: MuscleGroup): boolean {
        return !this.isSelected(muscle) && this.secondaryMuscles().includes(muscle);
    }

    public onKeydown(event: Event, muscle: MuscleGroup): void {
        event.preventDefault();
        this.muscleToggle.emit(muscle);
    }
}
