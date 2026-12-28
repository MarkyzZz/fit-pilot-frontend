import { BodyView } from './body-view.type';
import { MuscleGroup } from './muscle-group.type';

export type BodyMapRegion = {
    muscle: MuscleGroup;
    view: BodyView;
    paths: string[];
};
