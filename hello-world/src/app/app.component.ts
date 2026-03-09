import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  // variables
  title = 'hello-world';
  name = 'Joe Bloggs';

  // //methods
  // setTitle(title: string){
  //   this.title = title;
  // }
  // getTitle(){
  //   return this.title;
  // }
}
