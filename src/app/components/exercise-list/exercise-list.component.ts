import { Component, input, output } from '@angular/core';
import { TablerIconComponent } from 'angular-tabler-icons';
import { MaterialModule } from '../../material.module';
import { ExerciseLevel, ExerciseResponse } from '../../types';

@Component({
    selector: 'fp-exercise-list',
    imports: [MaterialModule, TablerIconComponent],
    templateUrl: './exercise-list.component.html',
    styleUrl: './exercise-list.component.scss',
})
export class ExerciseListComponent {
    public readonly exercises = input.required<ExerciseResponse[]>();
    public readonly isLoading = input(false);
    public readonly hasError = input(false);

    public readonly retry = output<void>();
    public readonly clearFilters = output<void>();

    public readonly difficultyClasses: Record<ExerciseLevel, string> = {
        beginner: 'bg-success/10 text-success',
        intermediate: 'bg-warning/10 text-warning',
        expert: 'bg-error/10 text-error',
    };
}
