import { Component, Input, numberAttribute } from '@angular/core';

@Component({
  selector: 'app-click-button',
  standalone: true,
  imports: [],
  templateUrl: './click-button.component.html',
  styleUrl: './click-button.component.css'
})
export class ClickButtonComponent {

  @Input({ transform: numberAttribute}) count = 0;

  onClicked(){
    this.count = this.count + 1;
  }

  

}
