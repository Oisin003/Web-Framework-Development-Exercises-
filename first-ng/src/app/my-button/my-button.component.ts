import { Component } from '@angular/core';

@Component({
  selector: 'app-my-button',
  standalone: true,
  imports: [],
  templateUrl: './my-button.component.html',
  styleUrls: ['./my-button.component.css']
})

export class MyButtonComponent {
  imageURL: string = "assets/atuLogo.png";

  onClick() {
    console.log("Click me damn it!");

  }

  onKeyup(event: Event) {
    console.log(event);
    console.log((event.target as HTMLInputElement).value);
  }

  onChange(event: Event) {
    console.log(event);
    console.log((event.target as HTMLSelectElement).value);
  }
}