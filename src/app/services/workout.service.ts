import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '@environments/environment';
import { PerPage } from '@app/enums';
import {
    ApiResponse,
    MuscleGroup,
    PaginatedResponse,
    RecommendedExerciseResponse,
    WorkoutListItemResponse,
    WorkoutRequest,
    WorkoutResponse,
} from '@app/types';

@Injectable({ providedIn: 'root' })
export class WorkoutService {
    private readonly http = inject(HttpClient);

    public getRecommendations(
        muscleGroups: MuscleGroup[],
        page: number,
        perPage: PerPage,
    ): Observable<PaginatedResponse<RecommendedExerciseResponse[]>> {
        const params = new HttpParams({
            fromObject: { 'muscle_groups[]': muscleGroups, page, per_page: perPage },
        });

        return this.http.get<PaginatedResponse<RecommendedExerciseResponse[]>>(
            `${environment.apiUrl}/api/exercises/recommendations`,
            { params },
        );
    }

    public getWorkouts(page: number, perPage: PerPage): Observable<PaginatedResponse<WorkoutListItemResponse[]>> {
        const params = new HttpParams({ fromObject: { page, per_page: perPage } });

        return this.http.get<PaginatedResponse<WorkoutListItemResponse[]>>(`${environment.apiUrl}/api/workouts`, {
            params,
        });
    }

    public getWorkout(id: number): Observable<ApiResponse<WorkoutResponse>> {
        return this.http.get<ApiResponse<WorkoutResponse>>(`${environment.apiUrl}/api/workouts/${id}`);
    }

    public createWorkout(request: WorkoutRequest): Observable<ApiResponse<WorkoutResponse>> {
        return this.http.post<ApiResponse<WorkoutResponse>>(`${environment.apiUrl}/api/workouts`, request);
    }

    public updateWorkout(id: number, request: WorkoutRequest): Observable<ApiResponse<WorkoutResponse>> {
        return this.http.put<ApiResponse<WorkoutResponse>>(`${environment.apiUrl}/api/workouts/${id}`, request);
    }

    public deleteWorkout(id: number): Observable<void> {
        return this.http.delete<void>(`${environment.apiUrl}/api/workouts/${id}`);
    }
}
