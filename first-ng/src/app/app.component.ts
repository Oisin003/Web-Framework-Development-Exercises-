import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { PlayersComponent } from "./players/players.component";
import { NbaplayersComponent } from "./nbaplayers/nbaplayers.component";
import { MyButtonComponent } from "./my-button/my-button.component";
import { ClickButtonComponent } from "./click-button/click-button.component";
import { EmployeeeComponent } from "./employeee/employeee.component";
import { FavouriteComponent } from "./favourite/favourite.component";
import { HomeComponent } from "./home/home.component";
import { NavComponent } from './nav/nav.component';
import { ChatAppComponent } from './chat-app/chat-app.component';

import { HttpClientModule} from '@angular/common/http'; 
import { ContactFormComponent } from './contact-form/contact-form.component';


@Component({
  selector: 'app-root',
  standalone: true,
  // imports: [PlayersComponent, 
  //   NbaplayersComponent,
  //    MyButtonComponent, 
  //    ClickButtonComponent, 
  //    EmployeeeComponent, 
  //    FavouriteComponent, 
  //    HttpClientModule, 
  //    HomeComponent, 
  //    NavComponent, 
  //    ContactFormComponent, 
  //    RouterLink, 
  //    RouterOutlet],
  imports: [PlayersComponent, NbaplayersComponent, MyButtonComponent, ClickButtonComponent, EmployeeeComponent, FavouriteComponent, ContactFormComponent, HttpClientModule, HomeComponent, NavComponent, RouterLink, RouterOutlet, ChatAppComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})

export class AppComponent {
  title = 'first-ng';
}
