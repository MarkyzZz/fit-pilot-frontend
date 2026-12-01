import { Component, input, model, output } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatChipListboxChange, MatChipsModule } from '@angular/material/chips';
import { MatSelectChange } from '@angular/material/select';
import { TablerIconComponent } from 'angular-tabler-icons';
import { MaterialModule } from '../../material.module';
import { ExerciseLevel, FilterOption } from '../../types';

@Component({
    selector: 'fp-exercises-filter',
    imports: [MaterialModule, MatChipsModule, ReactiveFormsModule, TablerIconComponent],
    templateUrl: './exercises-filter.component.html',
    styleUrl: './exercises-filter.component.scss',
})
export class ExercisesFilterComponent {
    public readonly resultCount = input.required<number>();
    public readonly totalCount = input.required<number>();
    public readonly searchControl = input.required<FormControl<string>>();
    public readonly hasActiveFilters = input(false);

    public readonly muscleGroup = model<string>('all');
    public readonly difficulty = model<ExerciseLevel | 'all'>('all');

    public readonly resetFilters = output<void>();

    public readonly muscleGroupOptions: FilterOption<string>[] = [
        { value: 'all', label: 'All' },
        { value: 'chest', label: 'Chest' },
        { value: 'lats', label: 'Lats' },
        { value: 'shoulders', label: 'Shoulders' },
        { value: 'biceps', label: 'Biceps' },
        { value: 'triceps', label: 'Triceps' },
        { value: 'quadriceps', label: 'Quads' },
        { value: 'hamstrings', label: 'Hamstrings' },
        { value: 'abdominals', label: 'Abs' },
    ];
    public readonly difficultyOptions: FilterOption<ExerciseLevel | 'all'>[] = [
        { value: 'all', label: 'All levels' },
        { value: 'beginner', label: 'Beginner' },
        { value: 'intermediate', label: 'Intermediate' },
        { value: 'expert', label: 'Expert' },
    ];

    public onMuscleGroupChange(change: MatChipListboxChange): void {
        this.muscleGroup.set(change.value);
    }

    public onDifficultyChange(change: MatSelectChange): void {
        this.difficulty.set(change.value);
    }
}
