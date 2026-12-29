import { FormControl, FormGroup } from '@angular/forms';

export type WorkoutSessionSetForm = FormGroup<{
    reps: FormControl<number | null>;
    weight: FormControl<number | null>;
}>;
