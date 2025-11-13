import { Routes } from '@angular/router';
import { Home } from './features/home/home';
import { Form } from './features/form/form';
import { Tabella } from './features/tabella/tabella';
import { RicercaMain } from './features/ricerca-main/ricerca-main';


export const routes: Routes = [
    {path: '', component: Home},
    {path: 'tabella', component: Tabella},
    {path: 'form', component: Form},
    {path: 'dashboard', component: RicercaMain},

];