import { Pipe, PipeTransform } from '@angular/core';
import { ExerciseResponse } from '@app/types';

@Pipe({
    name: 'exerciseImage',
})
export class ExerciseImagePipe implements PipeTransform {
    private readonly imagesByEquipment: Partial<Record<string, string>> = {
        barbell: 'assets/images/exercises/mock/barbell.svg',
        dumbbell: 'assets/images/exercises/mock/dumbbell.svg',
        cable: 'assets/images/exercises/mock/cable.svg',
        'body only': 'assets/images/exercises/mock/body-only.svg',
    };
    private readonly fallbackImage = 'assets/images/exercises/mock/other.svg';

    public transform(exercise: Pick<ExerciseResponse, 'equipment'>): string {
        return this.imagesByEquipment[exercise.equipment] ?? this.fallbackImage;
    }
}
