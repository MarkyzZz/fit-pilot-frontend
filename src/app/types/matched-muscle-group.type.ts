import { MuscleGroup } from '@app/types/muscle-group.type';
import { MuscleRole } from '@app/types/muscle-role.type';

export type MatchedMuscleGroup = {
    slug: MuscleGroup;
    role: MuscleRole;
};
