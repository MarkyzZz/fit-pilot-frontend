import { MuscleGroup } from './muscle-group.type';
import { MuscleRole } from './muscle-role.type';

export type MatchedMuscleGroup = {
    slug: MuscleGroup;
    role: MuscleRole;
};
