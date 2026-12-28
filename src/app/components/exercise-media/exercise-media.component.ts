import { Component } from '@angular/core';
import { TablerIconComponent } from 'angular-tabler-icons';

/** Placeholder for the exercise animation (image/GIF) until the media assets exist. */
@Component({
    selector: 'fp-exercise-media',
    imports: [TablerIconComponent],
    templateUrl: './exercise-media.component.html',
    styleUrl: './exercise-media.component.scss',
    host: { 'aria-hidden': 'true' },
})
export class ExerciseMediaComponent {}
