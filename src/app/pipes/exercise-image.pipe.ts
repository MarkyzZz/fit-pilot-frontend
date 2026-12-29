import { Pipe, PipeTransform } from '@angular/core';
import { EXERCISE_IMAGE_MOCK_FALLBACK, EXERCISE_IMAGE_MOCKS } from '@app/constants';
import { ExerciseResponse } from '@app/types';

@Pipe({
    name: 'exerciseImage',
})
export class ExerciseImagePipe implements PipeTransform {
    public transform(exercise: Pick<ExerciseResponse, 'equipment'>): string {
        return EXERCISE_IMAGE_MOCKS[exercise.equipment] ?? EXERCISE_IMAGE_MOCK_FALLBACK;
    }
}
