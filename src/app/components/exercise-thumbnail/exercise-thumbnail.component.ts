import { Component, computed, input } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { EXERCISE_IMAGE_MOCK_FALLBACK, EXERCISE_IMAGE_MOCKS } from '@app/constants';
import { ExerciseResponse } from '@app/types';

@Component({
    selector: 'fp-exercise-thumbnail',
    imports: [NgOptimizedImage],
    templateUrl: './exercise-thumbnail.component.html',
    styleUrl: './exercise-thumbnail.component.scss',
    host: {
        class: 'relative block overflow-hidden rounded-md',
    },
})
export class ExerciseThumbnailComponent {
    public readonly exercise = input.required<ExerciseResponse>();

    public readonly source = computed(
        () => EXERCISE_IMAGE_MOCKS[this.exercise().equipment] ?? EXERCISE_IMAGE_MOCK_FALLBACK,
    );
}
