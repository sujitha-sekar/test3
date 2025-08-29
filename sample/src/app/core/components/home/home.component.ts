import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {

  time: any;
  ids: any = '1';

  constructor() {
    // const date1String = 'Wed May 03 2023 14:40:57 GMT+0530 (India Standard Time)';
    const diffMilliseconds = this.date1.getTime() - this.date2.getTime();
    const diffSeconds = Math.floor(diffMilliseconds / 1000);
    const diffMinutes = Math.floor(diffSeconds / 60);
    const diffHours = Math.floor(diffMinutes / 60);
    const diffDays = Math.floor(diffHours / 24);
    this.time = diffDays + ' Days ' + diffHours + ' Hours ' + diffMinutes + ' Minutes ' + diffSeconds + ' Seconds '
    console.log('Time: ', this.time)
  }
  date2String = 'Tue May 12 2023 10:30:20 GMT+0530 (India Standard Time)';

  date1 = new Date();
  date2 = new Date(this.date2String);






  onClick(element: any) {
    console.log(element);
    this.ids = element;
  };


}
