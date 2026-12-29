import { afterNextRender, DestroyRef, Directive, ElementRef, inject, output } from '@angular/core';

/** Emits when the host element scrolls into view, e.g. to load the next page of an infinite list. */
@Directive({
    selector: '[fpInViewport]',
})
export class InViewportDirective {
    public readonly inViewport = output();

    private readonly element = inject<ElementRef<HTMLElement>>(ElementRef);

    public constructor() {
        const destroyRef = inject(DestroyRef);

        afterNextRender(() => {
            const observer = new IntersectionObserver((entries) => {
                if (entries.some((entry) => entry.isIntersecting)) {
                    this.inViewport.emit();
                }
            });

            observer.observe(this.element.nativeElement);
            destroyRef.onDestroy(() => observer.disconnect());
        });
    }
}
