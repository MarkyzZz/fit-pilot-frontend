import { BodyMapRegion } from '@app/types';
import { ellipsePath, roundedRectPath } from './svg-shapes';

/** Neutral body outline shared by the front and back view (viewBox 0 0 200 400). */
export const BODY_SILHOUETTE_PATHS: string[] = [
    ellipsePath(100, 34, 21, 24),
    roundedRectPath(91, 52, 18, 18, 6),
    roundedRectPath(66, 66, 68, 114, 20),
    roundedRectPath(42, 74, 22, 76, 11),
    roundedRectPath(136, 74, 22, 76, 11),
    roundedRectPath(35, 144, 18, 62, 9),
    roundedRectPath(147, 144, 18, 62, 9),
    ellipsePath(44, 214, 9, 11),
    ellipsePath(156, 214, 9, 11),
    roundedRectPath(70, 170, 60, 40, 16),
    roundedRectPath(66, 198, 32, 98, 16),
    roundedRectPath(102, 198, 32, 98, 16),
    roundedRectPath(70, 290, 24, 84, 12),
    roundedRectPath(106, 290, 24, 84, 12),
    ellipsePath(80, 380, 14, 7),
    ellipsePath(120, 380, 14, 7),
];

export const BODY_MAP_REGIONS: BodyMapRegion[] = [
    // Front view
    { muscle: 'shoulders', view: 'front', paths: [ellipsePath(58, 86, 14, 13), ellipsePath(142, 86, 14, 13)] },
    {
        muscle: 'chest',
        view: 'front',
        paths: [roundedRectPath(71, 77, 28, 31, 10), roundedRectPath(101, 77, 28, 31, 10)],
    },
    { muscle: 'biceps', view: 'front', paths: [ellipsePath(53, 118, 8, 22), ellipsePath(147, 118, 8, 22)] },
    { muscle: 'forearms', view: 'front', paths: [ellipsePath(44, 174, 7, 24), ellipsePath(156, 174, 7, 24)] },
    { muscle: 'abs', view: 'front', paths: [roundedRectPath(87, 112, 26, 58, 7)] },
    {
        muscle: 'obliques',
        view: 'front',
        paths: [roundedRectPath(71, 114, 13, 48, 6), roundedRectPath(116, 114, 13, 48, 6)],
    },
    { muscle: 'quads', view: 'front', paths: [ellipsePath(82, 248, 13, 40), ellipsePath(118, 248, 13, 40)] },
    { muscle: 'calves', view: 'front', paths: [ellipsePath(82, 330, 9, 30), ellipsePath(118, 330, 9, 30)] },

    // Back view
    {
        muscle: 'back',
        view: 'back',
        paths: [
            'M84 66H116L127 86L100 102L73 86Z',
            'M71 92L98 106V150L79 142Z',
            'M129 92L102 106V150L121 142Z',
            roundedRectPath(88, 150, 24, 22, 7),
        ],
    },
    { muscle: 'shoulders', view: 'back', paths: [ellipsePath(58, 86, 14, 13), ellipsePath(142, 86, 14, 13)] },
    { muscle: 'triceps', view: 'back', paths: [ellipsePath(53, 118, 8, 22), ellipsePath(147, 118, 8, 22)] },
    { muscle: 'forearms', view: 'back', paths: [ellipsePath(44, 174, 7, 24), ellipsePath(156, 174, 7, 24)] },
    { muscle: 'glutes', view: 'back', paths: [ellipsePath(85, 194, 15, 15), ellipsePath(115, 194, 15, 15)] },
    { muscle: 'hamstrings', view: 'back', paths: [ellipsePath(82, 254, 12, 38), ellipsePath(118, 254, 12, 38)] },
    { muscle: 'calves', view: 'back', paths: [ellipsePath(82, 328, 11, 30), ellipsePath(118, 328, 11, 30)] },
];
