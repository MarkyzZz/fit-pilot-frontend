import { Component, computed, input, output } from '@angular/core';
import { TablerIconComponent } from 'angular-tabler-icons';
import { MaterialModule } from '@app/material.module';

@Component({
    selector: 'fp-number-stepper',
    imports: [MaterialModule, TablerIconComponent],
    templateUrl: './number-stepper.component.html',
    styleUrl: './number-stepper.component.scss',
})
export class NumberStepperComponent {
    public readonly label = input.required<string>();
    public readonly value = input.required<number>();
    public readonly displayValue = input<string>();
    public readonly min = input(1);
    public readonly max = input(99);
    public readonly step = input(1);

    public readonly valueChange = output<number>();

    public readonly shownValue = computed(() => this.displayValue() ?? String(this.value()));

    public decrease(): void {
        this.valueChange.emit(Math.max(this.min(), this.value() - this.step()));
    }

    public increase(): void {
        this.valueChange.emit(Math.min(this.max(), this.value() + this.step()));
    }
}
