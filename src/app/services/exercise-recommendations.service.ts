import { computed, inject, Injectable, linkedSignal, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { PerPage } from '@app/enums';
import { MuscleGroup, RecommendedExerciseResponse } from '@app/types';
import { WorkoutService } from '@app/services/workout.service';

/** Recommends exercises for the selected muscles, page by page. Provided per page, not as a singleton. */
@Injectable()
export class ExerciseRecommendationsService {
    private readonly workoutService = inject(WorkoutService);

    public readonly pageSize = PerPage.Twelve;
    public readonly selectedMuscles = signal<MuscleGroup[]>([]);

    /** Zero-based, as MatPaginator counts. Goes back to the first page when the selected muscles change. */
    public readonly pageIndex = linkedSignal({ source: this.selectedMuscles, computation: () => 0 });

    private readonly resource = rxResource({
        params: () => {
            const muscles = this.selectedMuscles();

            return muscles.length > 0 ? { muscles, page: this.pageIndex() + 1 } : undefined;
        },
        stream: ({ params }) => this.workoutService.getRecommendations(params.muscles, params.page, this.pageSize),
    });

    public readonly exercises = computed<RecommendedExerciseResponse[]>(() =>
        this.resource.hasValue() ? (this.resource.value().data ?? []) : [],
    );
    public readonly total = computed(() => (this.resource.hasValue() ? this.resource.value().meta.total : 0));
    public readonly isLoading = this.resource.isLoading;
    public readonly hasError = computed(() => this.resource.error() !== undefined);

    public setMuscles(muscles: MuscleGroup[]): void {
        this.selectedMuscles.set(muscles);
    }

    public toggleMuscle(muscle: MuscleGroup): void {
        this.selectedMuscles.update((muscles) =>
            muscles.includes(muscle) ? muscles.filter((selected) => selected !== muscle) : [...muscles, muscle],
        );
    }

    public clearMuscles(): void {
        this.selectedMuscles.set([]);
    }

    public setPage(pageIndex: number): void {
        this.pageIndex.set(pageIndex);
    }

    public reload(): void {
        this.resource.reload();
    }
}
