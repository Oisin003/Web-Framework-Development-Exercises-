import { Component } from '@angular/core';
import {ReactiveFormsModule, FormControl, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-chat-app',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './chat-app.component.html',
  styleUrl: './chat-app.component.css'
})
export class ChatAppComponent {
    contactForm = new FormGroup({
      name: new FormControl(''),
      comment: new FormControl('')
    });

    submittedMessages: { name: string; comment: string }[] = [];
  
    submit(){
      const name = this.contactForm.value.name ?? '';
      const comment = this.contactForm.value.comment ?? '';

      if (name || comment) {
        this.submittedMessages.push({ name, comment });
      }
    }

}
