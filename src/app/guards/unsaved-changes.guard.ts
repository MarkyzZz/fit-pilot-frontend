import { inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { CanDeactivateFn } from '@angular/router';
import { map } from 'rxjs';
import { ConfirmDialogComponent } from '@app/components';
import { HasUnsavedChanges } from '@app/interfaces';
import { ConfirmDialogData } from '@app/types';

export const unsavedChangesGuard: CanDeactivateFn<HasUnsavedChanges> = (component) => {
    if (!component.hasUnsavedChanges()) {
        return true;
    }

    return inject(MatDialog)
        .open<ConfirmDialogComponent, ConfirmDialogData, boolean>(ConfirmDialogComponent, {
            width: '400px',
            data: {
                title: 'Discard your changes?',
                message: 'Your changes to this workout have not been saved.',
                confirmLabel: 'Discard',
                destructive: true,
            },
        })
        .afterClosed()
        .pipe(map(Boolean));
};
