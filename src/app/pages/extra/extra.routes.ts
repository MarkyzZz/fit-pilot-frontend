import { Routes } from '@angular/router';


// pages
import { AppIconsComponent } from '@app/pages/extra/icons/icons.component';
import { AppSamplePageComponent } from '@app/pages/extra/sample-page/sample-page.component';

export const ExtraRoutes: Routes = [
  {
    path: '',
    children: [
      {
        path: 'icons',
        component: AppIconsComponent,
      },
      {
        path: 'sample-page',
        component: AppSamplePageComponent,
      },
    ],
  },
];
