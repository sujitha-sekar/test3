import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-pipes-concepts',
  templateUrl: './pipes-concepts.component.html',
  styleUrls: ['./pipes-concepts.component.scss']
})
export class PipesConceptsComponent {


  dateOfBirth = new Date("06/08/2002");
  SearchText: any;
  UserMarks = 89;
  TotalMarks = 150;
  Subjects = ['English', 'Tamil', 'Maths', 'Biology', 'History'];
  date2String = 'Tue Dec 12 2022 10:30:20 GMT+0530 (India Standard Time)';
  date1 = new Date();
  date2 = new Date(this.date2String);
  constructor() {
  }

  value = '02:05:00';


}
