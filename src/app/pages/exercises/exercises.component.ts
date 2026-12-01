import { Component, computed, inject, signal } from '@angular/core';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';
import { FormControl } from '@angular/forms';
import { ExerciseListComponent } from '../../components/exercise-list/exercise-list.component';
import { ExercisesFilterComponent } from '../../components/exercises-filter/exercises-filter.component';
import { ExerciseService } from '../../services/exercise.service';
import { ExerciseLevel, ExerciseResponse } from '../../types';

@Component({
    selector: 'fp-exercises',
    imports: [ExercisesFilterComponent, ExerciseListComponent],
    templateUrl: './exercises.component.html',
    styleUrl: './exercises.component.scss',
})
export class ExercisesComponent {
    private readonly exerciseService = inject(ExerciseService);

    public readonly exercisesResource = rxResource({
        stream: () => this.exerciseService.getExercises(),
    });
    public readonly exercises = computed<ExerciseResponse[]>(() => this.exercisesResource.value()?.data ?? []);
    public readonly hasLoadError = computed(() => this.exercisesResource.error() !== undefined);

    public readonly searchControl = new FormControl('', { nonNullable: true });
    public readonly searchTerm = toSignal(this.searchControl.valueChanges, { initialValue: '' });

    public readonly selectedMuscleGroup = signal<string>('all');
    public readonly selectedDifficulty = signal<ExerciseLevel | 'all'>('all');

    public readonly filteredExercises = computed(() => {
        const term = this.searchTerm().trim().toLowerCase();
        const muscleGroup = this.selectedMuscleGroup();
        const difficulty = this.selectedDifficulty();

        return this.exercises().filter(
            (exercise) =>
                (muscleGroup === 'all' || exercise.primaryMuscles.includes(muscleGroup)) &&
                (difficulty === 'all' || exercise.level === difficulty) &&
                (term === '' ||
                    exercise.name.toLowerCase().includes(term) ||
                    exercise.equipment.toLowerCase().includes(term)),
        );
    });

    public readonly hasActiveFilters = computed(
        () =>
            this.searchTerm().trim() !== '' ||
            this.selectedMuscleGroup() !== 'all' ||
            this.selectedDifficulty() !== 'all',
    );

    public resetFilters(): void {
        this.searchControl.setValue('');
        this.selectedMuscleGroup.set('all');
        this.selectedDifficulty.set('all');
    }
}
