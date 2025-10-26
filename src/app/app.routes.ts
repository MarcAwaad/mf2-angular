import { Routes } from '@angular/router';
import { PresentationListComponent } from '../presentations/presentation-list/presentation-list.component';
import { PresentationViewerComponent } from '../presentations/presentation-viewer/presentation-viewer.component';

export const routes: Routes = [
  { path: '', component: PresentationListComponent },
  { path: 'presentation/:id', component: PresentationViewerComponent }
];