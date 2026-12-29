import {
    afterRenderEffect,
    Component,
    computed,
    DOCUMENT,
    ElementRef,
    inject,
    input,
    linkedSignal,
    numberAttribute,
    signal,
    viewChild,
} from '@angular/core';
import { HttpErrorResponse, HttpStatusCode } from '@angular/common/http';
import { rxResource } from '@angular/core/rxjs-interop';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router, RouterLink } from '@angular/router';
import { TablerIconComponent } from 'angular-tabler-icons';
import { filter, finalize, Observable, of } from 'rxjs';
import { ConfirmDialogComponent, ElapsedTimerComponent, SessionExerciseComponent } from '@app/components';
import { WorkoutSessionStatus } from '@app/enums';
import { MaterialModule } from '@app/material.module';
import { ActiveSessionService, WorkoutSessionService } from '@app/services';
import { ApiResponse, ConfirmDialogData, WorkoutSessionResponse, WorkoutSessionSetResponse } from '@app/types';

@Component({
    selector: 'fp-workout-session',
    imports: [MaterialModule, RouterLink, TablerIconComponent, ElapsedTimerComponent, SessionExerciseComponent],
    templateUrl: './workout-session.component.html',
    styleUrl: './workout-session.component.scss',
})
export class WorkoutSessionComponent {
    private readonly workoutSessionService = inject(WorkoutSessionService);
    private readonly activeSessionService = inject(ActiveSessionService);
    private readonly dialog = inject(MatDialog);
    private readonly router = inject(Router);
    private readonly snackBar = inject(MatSnackBar);
    private readonly document = inject(DOCUMENT);
    private readonly heading = viewChild<ElementRef<HTMLElement>>('heading');

    public readonly id = input.required({ transform: numberAttribute });
    public readonly isClosing = signal(false);
    public readonly isTogglingPause = signal(false);
    public readonly addingSetPosition = signal<number | null>(null);

    private readonly hasValidId = computed(() => Number.isInteger(this.id()) && this.id() > 0);

    public readonly sessionResource = rxResource({
        params: () => (this.hasValidId() ? { id: this.id() } : undefined),
        stream: ({ params }) => this.workoutSessionService.getSession(params.id),
    });

    public readonly session = linkedSignal(() =>
        this.sessionResource.hasValue() ? this.sessionResource.value().data : undefined,
    );
    public readonly isInProgress = computed(() => this.session()?.status === WorkoutSessionStatus.InProgress);
    public readonly isPaused = computed(() => this.isInProgress() && this.session()?.pausedAt !== null);
    public readonly allSets = computed(() => this.session()?.exercises.flatMap((item) => item.sets) ?? []);
    public readonly completedSetCount = computed(() => this.allSets().filter((set) => set.completedAt !== null).length);
    public readonly progressPercent = computed(() =>
        this.allSets().length === 0 ? 0 : Math.round((this.completedSetCount() / this.allSets().length) * 100),
    );
    public readonly isNotFound = computed(() => {
        const error = this.sessionResource.error();

        return (
            !this.hasValidId() ||
            (error instanceof HttpErrorResponse &&
                (error.status === HttpStatusCode.NotFound || error.status === HttpStatusCode.Forbidden))
        );
    });

    public constructor() {
        afterRenderEffect(() => this.heading()?.nativeElement.focus());
    }

    public onSetSaved(savedSet: WorkoutSessionSetResponse): void {
        const wasCompleted = this.allSets().find((set) => set.id === savedSet.id)?.completedAt !== null;

        this.session.update((session) =>
            session
                ? {
                      ...session,
                      exercises: session.exercises.map((item) => ({
                          ...item,
                          sets: item.sets.map((set) => (set.id === savedSet.id ? savedSet : set)),
                      })),
                  }
                : session,
        );

        if (!wasCompleted && savedSet.completedAt !== null) {
            this.focusNextOpenSet(savedSet.id);
        }
    }

    public addSet(session: WorkoutSessionResponse, position: number): void {
        this.addingSetPosition.set(position);
        this.workoutSessionService
            .addSet(session.id, { position })
            .pipe(finalize(() => this.addingSetPosition.set(null)))
            .subscribe({
                next: ({ data }) => {
                    if (data) {
                        this.appendSet(position, data);
                    }
                },
                error: () => this.snackBar.open('Could not add a set. Please try again.', 'Close', { duration: 6000 }),
            });
    }

    public togglePause(session: WorkoutSessionResponse): void {
        const request = session.pausedAt
            ? this.workoutSessionService.resume(session.id)
            : this.workoutSessionService.pause(session.id);

        this.isTogglingPause.set(true);
        request.pipe(finalize(() => this.isTogglingPause.set(false))).subscribe({
            next: ({ data }) => {
                if (data) {
                    this.session.set(data);
                    this.activeSessionService.set(data);
                }
            },
            error: () =>
                this.snackBar.open('Could not update the workout timer. Please try again.', 'Close', {
                    duration: 6000,
                }),
        });
    }

    public confirmFinish(session: WorkoutSessionResponse): void {
        const openSetCount = this.allSets().length - this.completedSetCount();
        const openSetLabel = openSetCount === 1 ? '1 set is' : `${openSetCount} sets are`;
        const confirmation: Observable<boolean | undefined> =
            openSetCount === 0
                ? of(true)
                : this.dialog
                      .open<ConfirmDialogComponent, ConfirmDialogData, boolean>(ConfirmDialogComponent, {
                          width: '400px',
                          data: {
                              title: 'Finish workout?',
                              message: `${openSetLabel} not done and will count as skipped.`,
                              confirmLabel: 'Finish',
                          },
                      })
                      .afterClosed();

        confirmation
            .pipe(filter(Boolean))
            .subscribe(() =>
                this.close(session, this.workoutSessionService.finish(session.id), 'Workout finished', 'finish'),
            );
    }

    public confirmCancel(session: WorkoutSessionResponse): void {
        this.dialog
            .open<ConfirmDialogComponent, ConfirmDialogData, boolean>(ConfirmDialogComponent, {
                width: '400px',
                data: {
                    title: 'Cancel workout?',
                    message: 'The sets you logged in this session will not be saved to your history.',
                    confirmLabel: 'Cancel workout',
                    destructive: true,
                },
            })
            .afterClosed()
            .pipe(filter(Boolean))
            .subscribe(() =>
                this.close(session, this.workoutSessionService.cancel(session.id), 'Workout cancelled', 'cancel'),
            );
    }

    private close(
        session: WorkoutSessionResponse,
        request: Observable<ApiResponse<WorkoutSessionResponse>>,
        successMessage: string,
        action: string,
    ): void {
        this.isClosing.set(true);
        request.pipe(finalize(() => this.isClosing.set(false))).subscribe({
            next: () => {
                this.activeSessionService.clear();
                void this.router.navigate(session.workoutId ? ['/workouts', session.workoutId] : ['/workouts']);
                this.snackBar.open(successMessage, 'Close', { duration: 4000 });
            },
            error: () =>
                this.snackBar.open(`Could not ${action} the workout. Please try again.`, 'Close', { duration: 6000 }),
        });
    }

    private appendSet(position: number, addedSet: WorkoutSessionSetResponse): void {
        this.session.update((session) =>
            session
                ? {
                      ...session,
                      exercises: session.exercises.map((item) =>
                          item.position === position ? { ...item, sets: [...item.sets, addedSet] } : item,
                      ),
                  }
                : session,
        );
    }

    private focusNextOpenSet(setId: number): void {
        const sets = this.allSets();
        const nextOpenSet = sets
            .slice(sets.findIndex((set) => set.id === setId) + 1)
            .find((set) => set.completedAt === null);

        if (nextOpenSet) {
            this.document.getElementById(`set-${nextOpenSet.id}-reps`)?.focus();
        }
    }
}
