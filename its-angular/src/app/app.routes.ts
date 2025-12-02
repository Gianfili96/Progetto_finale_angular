import { Routes } from '@angular/router';
import { NotFoundComponent } from './components/not-found/not-found.component';
import { HomeComponent } from './components/home/home.component';
import { PrenotaComponent } from './components/pages/prenota/prenota.component';
import { ModelComponent } from './components/pages/model/model.component';
import { ContactComponent } from './components/pages/contatti/contact.component';
export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'model', component: ModelComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'prenota', component: PrenotaComponent },
  { path: '**', component: NotFoundComponent },
];
