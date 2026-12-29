import { inject, Injectable, linkedSignal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { AuthService } from '@app/services/auth.service';
import { WorkoutSessionService } from '@app/services/workout-session.service';
import { WorkoutSessionResponse } from '@app/types';

@Injectable({
    providedIn: 'root',
})
export class ActiveSessionService {
    private readonly authService = inject(AuthService);
    private readonly workoutSessionService = inject(WorkoutSessionService);

    private readonly activeSessionResource = rxResource({
        params: () => {
            const user = this.authService.currentUser();

            return user?.verified ? { userId: user.id } : undefined;
        },
        stream: () => this.workoutSessionService.getActiveSession(),
    });

    public readonly session = linkedSignal<WorkoutSessionResponse | null>(() =>
        this.activeSessionResource.hasValue() ? (this.activeSessionResource.value().data ?? null) : null,
    );

    public set(session: WorkoutSessionResponse): void {
        this.session.set(session);
    }

    public clear(): void {
        this.session.set(null);
    }
}
