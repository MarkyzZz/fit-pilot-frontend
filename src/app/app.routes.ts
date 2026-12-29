import { Routes } from '@angular/router';
import { BlankComponent } from './layouts/blank/blank.component';
import { FullComponent } from './layouts/full/full.component';
import { authGuard } from './guards/auth.guard';
import { emailVerifiedGuard } from './guards/email-verified.guard';
import { unsavedChangesGuard } from './guards/unsaved-changes.guard';

export const routes: Routes = [
    {
        path: '',
        component: FullComponent,
        canActivate: [authGuard, emailVerifiedGuard],
        children: [
            {
                path: '',
                redirectTo: '/dashboard',
                pathMatch: 'full',
            },
            {
                path: 'dashboard',
                loadChildren: () => import('./pages/pages.routes').then((m) => m.PagesRoutes),
            },
            {
                path: 'ui-components',
                loadChildren: () =>
                    import('./pages/ui-components/ui-components.routes').then((m) => m.UiComponentsRoutes),
            },
            {
                path: 'exercises',
                loadComponent: () =>
                    import('./pages/exercises/exercises.component').then((m) => m.ExercisesComponent),
            },
            {
                path: 'workouts',
                loadComponent: () =>
                    import('./pages/my-workouts/my-workouts.component').then((m) => m.MyWorkoutsComponent),
            },
            {
                path: 'workouts/create',
                loadComponent: () =>
                    import('./pages/create-workout/create-workout.component').then((m) => m.CreateWorkoutComponent),
            },
            {
                path: 'workouts/:id',
                loadComponent: () =>
                    import('./pages/workout-detail/workout-detail.component').then((m) => m.WorkoutDetailComponent),
            },
            {
                path: 'workouts/:id/edit',
                loadComponent: () =>
                    import('./pages/edit-workout/edit-workout.component').then((m) => m.EditWorkoutComponent),
                canDeactivate: [unsavedChangesGuard],
            },
            {
                path: 'extra',
                loadChildren: () => import('./pages/extra/extra.routes').then((m) => m.ExtraRoutes),
            },
        ],
    },
    {
        path: '',
        component: BlankComponent,
        children: [
            {
                path: 'authentication',
                loadChildren: () =>
                    import('./pages/authentication/authentication.routes').then((m) => m.AuthenticationRoutes),
            },
        ],
    },
    {
        path: '**',
        redirectTo: 'authentication/error',
    },
];
