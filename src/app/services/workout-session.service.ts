import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '@environments/environment';
import {
    AddWorkoutSessionSetRequest,
    ApiResponse,
    WorkoutSessionResponse,
    WorkoutSessionSetRequest,
    WorkoutSessionSetResponse,
} from '@app/types';

@Injectable({
    providedIn: 'root',
})
export class WorkoutSessionService {
    private readonly http = inject(HttpClient);
    private readonly baseUrl = `${environment.apiUrl}/api/workout-sessions`;

    public start(workoutId: number): Observable<ApiResponse<WorkoutSessionResponse>> {
        return this.http.post<ApiResponse<WorkoutSessionResponse>>(
            `${environment.apiUrl}/api/workouts/${workoutId}/sessions`,
            {},
        );
    }

    public getActiveSession(): Observable<ApiResponse<WorkoutSessionResponse | null>> {
        return this.http.get<ApiResponse<WorkoutSessionResponse | null>>(`${this.baseUrl}/active`);
    }

    public getSession(id: number): Observable<ApiResponse<WorkoutSessionResponse>> {
        return this.http.get<ApiResponse<WorkoutSessionResponse>>(`${this.baseUrl}/${id}`);
    }

    public updateSet(
        sessionId: number,
        setId: number,
        request: WorkoutSessionSetRequest,
    ): Observable<ApiResponse<WorkoutSessionSetResponse>> {
        return this.http.patch<ApiResponse<WorkoutSessionSetResponse>>(
            `${this.baseUrl}/${sessionId}/sets/${setId}`,
            request,
        );
    }

    public addSet(
        sessionId: number,
        request: AddWorkoutSessionSetRequest,
    ): Observable<ApiResponse<WorkoutSessionSetResponse>> {
        return this.http.post<ApiResponse<WorkoutSessionSetResponse>>(`${this.baseUrl}/${sessionId}/sets`, request);
    }

    public pause(id: number): Observable<ApiResponse<WorkoutSessionResponse>> {
        return this.http.post<ApiResponse<WorkoutSessionResponse>>(`${this.baseUrl}/${id}/pause`, {});
    }

    public resume(id: number): Observable<ApiResponse<WorkoutSessionResponse>> {
        return this.http.post<ApiResponse<WorkoutSessionResponse>>(`${this.baseUrl}/${id}/resume`, {});
    }

    public finish(id: number): Observable<ApiResponse<WorkoutSessionResponse>> {
        return this.http.post<ApiResponse<WorkoutSessionResponse>>(`${this.baseUrl}/${id}/finish`, {});
    }

    public cancel(id: number): Observable<ApiResponse<WorkoutSessionResponse>> {
        return this.http.post<ApiResponse<WorkoutSessionResponse>>(`${this.baseUrl}/${id}/cancel`, {});
    }
}
