import { Component, input } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { ExerciseImagePipe } from '@app/pipes';
import { ExerciseResponse } from '@app/types';

@Component({
    selector: 'fp-exercise-thumbnail',
    imports: [NgOptimizedImage, ExerciseImagePipe],
    templateUrl: './exercise-thumbnail.component.html',
    styleUrl: './exercise-thumbnail.component.scss',
    host: {
        class: 'relative block overflow-hidden rounded-md',
    },
})
export class ExerciseThumbnailComponent {
    public readonly exercise = input.required<ExerciseResponse>();
}
