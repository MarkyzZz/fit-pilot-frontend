import { Component, input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MuscleListPipe } from '@app/pipes';
import { WorkoutListItemResponse } from '@app/types';
import { MaterialModule } from '@app/material.module';
import { BodyMapPairComponent } from '../body-map-pair/body-map-pair.component';

@Component({
    selector: 'fp-workout-card',
    imports: [MaterialModule, RouterLink, DatePipe, MuscleListPipe, BodyMapPairComponent],
    templateUrl: './workout-card.component.html',
    styleUrl: './workout-card.component.scss',
    host: { class: 'block h-full' },
})
export class WorkoutCardComponent {
    public readonly workout = input.required<WorkoutListItemResponse>();
}
