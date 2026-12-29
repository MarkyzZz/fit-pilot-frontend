import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { TablerIconComponent } from 'angular-tabler-icons';
import { filter, map } from 'rxjs';
import { MaterialModule } from '@app/material.module';
import { ActiveSessionService } from '@app/services';
import { ElapsedTimerComponent } from '@app/components/elapsed-timer/elapsed-timer.component';

@Component({
    selector: 'fp-active-session-banner',
    imports: [MaterialModule, RouterLink, TablerIconComponent, ElapsedTimerComponent],
    templateUrl: './active-session-banner.component.html',
    styleUrl: './active-session-banner.component.scss',
})
export class ActiveSessionBannerComponent {
    private readonly router = inject(Router);

    public readonly session = inject(ActiveSessionService).session;

    private readonly currentPath = toSignal(
        this.router.events.pipe(
            filter((event) => event instanceof NavigationEnd),
            map((event) => event.urlAfterRedirects.split(/[?#]/)[0]),
        ),
        { initialValue: this.router.url.split(/[?#]/)[0] },
    );

    public readonly isVisible = computed(() => {
        const session = this.session();

        return session !== null && this.currentPath() !== `/workout-sessions/${session.id}`;
    });
}
