import { BodyView } from '@app/types/body-view.type';
import { MuscleGroup } from '@app/types/muscle-group.type';

export type BodyMapRegion = {
    muscle: MuscleGroup;
    view: BodyView;
    paths: string[];
};
