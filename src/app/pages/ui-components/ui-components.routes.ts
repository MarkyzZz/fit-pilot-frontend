import { Routes } from '@angular/router';

// ui
import { AppBadgeComponent } from '@app/pages/ui-components/badge/badge.component';
import { AppChipsComponent } from '@app/pages/ui-components/chips/chips.component';
import { AppListsComponent } from '@app/pages/ui-components/lists/lists.component';
import { AppMenuComponent } from '@app/pages/ui-components/menu/menu.component';
import { AppTooltipsComponent } from '@app/pages/ui-components/tooltips/tooltips.component';
import { AppFormsComponent } from '@app/pages/ui-components/forms/forms.component';
import { AppTablesComponent } from '@app/pages/ui-components/tables/tables.component';

export const UiComponentsRoutes: Routes = [
  {
    path: '',
    children: [
      {
        path: 'badge',
        component: AppBadgeComponent,
      },
      {
        path: 'chips',
        component: AppChipsComponent,
      },
      {
        path: 'lists',
        component: AppListsComponent,
      },
      {
        path: 'menu',
        component: AppMenuComponent,
      },
      {
        path: 'tooltips',
        component: AppTooltipsComponent,
      },
      {
        path: 'forms',
        component: AppFormsComponent,
      },
      {
        path: 'tables',
        component: AppTablesComponent,
      },
    ],
  },
];
