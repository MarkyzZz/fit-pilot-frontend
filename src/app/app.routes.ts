import { Routes } from '@angular/router';
import { BlankComponent } from '@app/layouts/blank/blank.component';
import { FullComponent } from '@app/layouts/full/full.component';
import { authGuard, emailVerifiedGuard, unsavedChangesGuard } from '@app/guards';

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
                loadChildren: () => import('@app/pages/pages.routes').then((m) => m.PagesRoutes),
            },
            {
                path: 'ui-components',
                loadChildren: () =>
                    import('@app/pages/ui-components/ui-components.routes').then((m) => m.UiComponentsRoutes),
            },
            {
                path: 'exercises',
                loadComponent: () =>
                    import('@app/pages/exercises/exercises.component').then((m) => m.ExercisesComponent),
            },
            {
                path: 'workouts',
                loadComponent: () =>
                    import('@app/pages/my-workouts/my-workouts.component').then((m) => m.MyWorkoutsComponent),
            },
            {
                path: 'workouts/create',
                loadComponent: () =>
                    import('@app/pages/create-workout/create-workout.component').then((m) => m.CreateWorkoutComponent),
            },
            {
                path: 'workouts/:id',
                loadComponent: () =>
                    import('@app/pages/workout-detail/workout-detail.component').then((m) => m.WorkoutDetailComponent),
            },
            {
                path: 'workouts/:id/edit',
                loadComponent: () =>
                    import('@app/pages/edit-workout/edit-workout.component').then((m) => m.EditWorkoutComponent),
                canDeactivate: [unsavedChangesGuard],
            },
            {
                path: 'workout-sessions/:id',
                loadComponent: () =>
                    import('@app/pages/workout-session/workout-session.component').then(
                        (m) => m.WorkoutSessionComponent,
                    ),
            },
            {
                path: 'extra',
                loadChildren: () => import('@app/pages/extra/extra.routes').then((m) => m.ExtraRoutes),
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
                    import('@app/pages/authentication/authentication.routes').then((m) => m.AuthenticationRoutes),
            },
        ],
    },
    {
        path: '**',
        redirectTo: 'authentication/error',
    },
];
