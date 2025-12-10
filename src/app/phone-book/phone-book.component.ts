import { Component } from '@angular/core';

@Component({
  selector: 'app-phone-book',
  templateUrl: './phone-book.component.html',
  styleUrls: ['./phone-book.component.css']
})
export class PhoneBookComponent {

  fullName: string ='';
  email: string ='';
  phone: string ='';

  contacts: any[] = [];

  saveContact() {
    if (!this.fullName || !this.email || !this.phone) {
      alert("Please fill all fields");
      return;
    }

    this.contacts.push({
      fullName: this.fullName,
      email: this.email,
      phone: this.phone
    });

    this.fullName ='';
    this.email ='';
    this.phone ='';
  }

  deleteContact(index: number) {
    this.contacts.splice(index, 1);
  }

}
