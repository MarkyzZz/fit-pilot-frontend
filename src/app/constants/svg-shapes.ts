export function ellipsePath(centerX: number, centerY: number, radiusX: number, radiusY: number): string {
    return (
        `M${centerX - radiusX} ${centerY} ` +
        `a${radiusX} ${radiusY} 0 1 0 ${radiusX * 2} 0 ` +
        `a${radiusX} ${radiusY} 0 1 0 ${-radiusX * 2} 0Z`
    );
}

export function roundedRectPath(x: number, y: number, width: number, height: number, radius: number): string {
    return (
        `M${x + radius} ${y}H${x + width - radius}` +
        `A${radius} ${radius} 0 0 1 ${x + width} ${y + radius}V${y + height - radius}` +
        `A${radius} ${radius} 0 0 1 ${x + width - radius} ${y + height}H${x + radius}` +
        `A${radius} ${radius} 0 0 1 ${x} ${y + height - radius}V${y + radius}` +
        `A${radius} ${radius} 0 0 1 ${x + radius} ${y}Z`
    );
}
