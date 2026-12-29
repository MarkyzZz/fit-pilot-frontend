import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '@environments/environment';
import { ApiResponse, ExerciseResponse } from '@app/types';

@Injectable({ providedIn: 'root' })
export class ExerciseService {
    private readonly http = inject(HttpClient);

    public getExercises(): Observable<ApiResponse<ExerciseResponse[]>> {
        return this.http.get<ApiResponse<ExerciseResponse[]>>(`${environment.apiUrl}/api/exercises`);
    }
}
