import { Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MaterialModule } from '@app/material.module';
import { ConfirmDialogData } from '@app/types';

@Component({
    selector: 'fp-confirm-dialog',
    imports: [MaterialModule],
    templateUrl: './confirm-dialog.component.html',
    styleUrl: './confirm-dialog.component.scss',
})
export class ConfirmDialogComponent {
    public readonly data = inject<ConfirmDialogData>(MAT_DIALOG_DATA);
}
