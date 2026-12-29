import {
    afterNextRender,
    Component,
    computed,
    ElementRef,
    inject,
    linkedSignal,
    ResourceSnapshot,
    signal,
    viewChild,
} from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { TablerIconComponent } from 'angular-tabler-icons';
import { LegendSwatchComponent, WorkoutCardComponent } from '@app/components';
import { InViewportDirective } from '@app/directives';
import { PerPage } from '@app/enums';
import { WorkoutService } from '@app/services';
import { PaginatedResponse, PaginationMeta, WorkoutListItemResponse } from '@app/types';
import { MaterialModule } from '@app/material.module';

@Component({
    selector: 'fp-my-workouts',
    imports: [
        MaterialModule,
        RouterLink,
        TablerIconComponent,
        WorkoutCardComponent,
        LegendSwatchComponent,
        InViewportDirective,
    ],
    templateUrl: './my-workouts.component.html',
})
export class MyWorkoutsComponent {
    private readonly workoutService = inject(WorkoutService);
    private readonly heading = viewChild.required<ElementRef<HTMLElement>>('heading');
    private readonly page = signal(1);

    public readonly pageResource = rxResource({
        params: () => ({ page: this.page() }),
        stream: ({ params }) => this.workoutService.getWorkouts(params.page, PerPage.Twelve),
    });

    /** Every workout loaded so far: each resolved page is appended to the previous ones. */
    public readonly workouts = linkedSignal<
        ResourceSnapshot<PaginatedResponse<WorkoutListItemResponse[]> | undefined>,
        WorkoutListItemResponse[]
    >({
        source: this.pageResource.snapshot,
        computation: (snapshot, previous) => {
            const loaded = previous?.value ?? [];

            if (snapshot.status !== 'resolved' || snapshot.value === undefined) {
                return loaded;
            }

            const pageWorkouts = snapshot.value.data ?? [];

            return snapshot.value.meta.current_page === 1 ? pageWorkouts : [...loaded, ...pageWorkouts];
        },
    });

    public readonly pagination = linkedSignal<
        ResourceSnapshot<PaginatedResponse<WorkoutListItemResponse[]> | undefined>,
        PaginationMeta | undefined
    >({
        source: this.pageResource.snapshot,
        computation: (snapshot, previous) =>
            snapshot.status === 'resolved' && snapshot.value !== undefined ? snapshot.value.meta : previous?.value,
    });

    public readonly hasError = computed(() => this.pageResource.error() !== undefined);
    public readonly hasMore = computed(() => {
        const pagination = this.pagination();

        return pagination !== undefined && pagination.current_page < pagination.last_page;
    });
    public readonly canLoadMore = computed(() => this.hasMore() && !this.pageResource.isLoading() && !this.hasError());

    public constructor() {
        afterNextRender(() => this.heading().nativeElement.focus());
    }

    public loadMore(): void {
        const pagination = this.pagination();

        if (pagination !== undefined && this.canLoadMore()) {
            this.page.set(pagination.current_page + 1);
        }
    }
}
