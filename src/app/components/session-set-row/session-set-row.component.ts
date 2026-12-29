import { Component, effect, inject, input, linkedSignal, output } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCheckboxChange } from '@angular/material/checkbox';
import { MatSnackBar } from '@angular/material/snack-bar';
import { catchError, concatMap, EMPTY, Subject } from 'rxjs';
import { MaterialModule } from '@app/material.module';
import { WorkoutSessionService } from '@app/services';
import { WorkoutSessionSetForm, WorkoutSessionSetRequest, WorkoutSessionSetResponse } from '@app/types';

@Component({
    selector: 'tr[fp-session-set-row]',
    imports: [MaterialModule, ReactiveFormsModule],
    templateUrl: './session-set-row.component.html',
    styleUrl: './session-set-row.component.scss',
    host: {
        '[class.done]': 'completed()',
    },
})
export class SessionSetRowComponent {
    private readonly workoutSessionService = inject(WorkoutSessionService);
    private readonly snackBar = inject(MatSnackBar);
    private readonly saveRequests = new Subject<WorkoutSessionSetRequest>();
    private pendingSaveCount = 0;

    public readonly sessionId = input.required<number>();
    public readonly set = input.required<WorkoutSessionSetResponse>();
    public readonly exerciseName = input.required<string>();
    public readonly readOnly = input(false);

    public readonly saved = output<WorkoutSessionSetResponse>();

    public readonly completed = linkedSignal(() => this.set().completedAt !== null);

    public readonly form: WorkoutSessionSetForm = new FormGroup({
        reps: new FormControl<number | null>(null, [
            Validators.min(0),
            Validators.max(100),
            Validators.pattern(/^\d+$/),
        ]),
        weight: new FormControl<number | null>(null, [Validators.min(0), Validators.max(1000)]),
    });

    public constructor() {
        effect(() => {
            if (!this.form.dirty) {
                this.resetForm();
            }
        });

        effect(() => (this.readOnly() ? this.form.disable() : this.form.enable()));

        this.saveRequests
            .pipe(
                concatMap((request) =>
                    this.workoutSessionService.updateSet(this.sessionId(), this.set().id, request).pipe(
                        catchError(() => {
                            this.pendingSaveCount--;
                            this.revert();

                            return EMPTY;
                        }),
                    ),
                ),
                takeUntilDestroyed(),
            )
            .subscribe(({ data }) => {
                this.pendingSaveCount--;

                if (data && this.pendingSaveCount === 0) {
                    this.saved.emit(data);
                }
            });
    }

    public saveIfChanged(): void {
        if (this.form.dirty) {
            this.save();
        }
    }

    public toggleCompleted(change: MatCheckboxChange): void {
        if (this.form.invalid) {
            change.source.checked = !change.checked;
            this.form.markAllAsTouched();

            return;
        }

        this.completed.set(change.checked);
        this.save();
    }

    private save(): void {
        if (this.form.invalid) {
            this.form.markAllAsTouched();

            return;
        }

        const { reps, weight } = this.form.getRawValue();

        this.form.markAsPristine();
        this.pendingSaveCount++;
        this.saveRequests.next({ actual_reps: reps, weight, completed: this.completed() });
    }

    private revert(): void {
        this.completed.set(this.set().completedAt !== null);
        this.resetForm();
        this.snackBar.open('Could not save the set. Please try again.', 'Close', { duration: 6000 });
    }

    private resetForm(): void {
        const set = this.set();

        this.form.reset({ reps: set.actualReps ?? set.plannedReps, weight: set.weight }, { emitEvent: false });
    }
}
