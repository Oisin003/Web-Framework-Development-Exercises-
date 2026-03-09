import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PlayersComponent } from "./players/players.component";
import { NbaplayersComponent } from "./nbaplayers/nbaplayers.component";
import { MyButtonComponent } from "./my-button/my-button.component";
import { ClickButtonComponent } from "./click-button/click-button.component";
import { EmployeeeComponent } from "./employeee/employeee.component";
import { FavouriteComponent } from "./favourite/favourite.component";

import { HttpClientModule} from '@angular/common/http'; 
import { NavComponent } from './nav/nav.component';

import
@Component({
  selector: 'app-root',
  standalone: true,
  // imports: [RouterOutlet, PlayersComponent, NbaplayersComponent, MyButtonComponent, ClickButtonComponent, EmployeeeComponent, FavouriteComponent],
  imports: [PlayersComponent, NbaplayersComponent, MyButtonComponent, ClickButtonComponent, EmployeeeComponent, FavouriteComponent, HttpClientModule, HomeComponent, NavComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'first-ng';
}
