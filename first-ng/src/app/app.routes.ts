import { Routes } from '@angular/router';

import { HomeComponent } from './home/home.component';

import { PlayersComponent } from './players/players.component';

import { ContactFormComponent } from './contact-form/contact-form.component';

import { PlayerComponent } from './players/player.component';

export const routes: Routes = [
    {path : '', component : HomeComponent, title: 'Home Page'},
    {path : 'players', component: PlayersComponent, title: 'Players Page'},
    {path : 'contact', component: ContactFormComponent, title: 'Contact Page'},
    {path : 'player/:playerID', component: PlayerComponent, title: 'Player Detail Page'}
];
