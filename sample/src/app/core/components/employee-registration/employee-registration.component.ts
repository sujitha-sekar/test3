import { Component } from '@angular/core';

@Component({
  selector: 'app-employee-registration',
  templateUrl: './employee-registration.component.html',
  styleUrls: ['./employee-registration.component.scss']
})
export class EmployeeRegistrationComponent {

  value: any;
  isShow: boolean = true;
  onToggle() {
    this.isShow = !this.isShow;
  };
  show() {
    return 'This is a demo tool tip'
  };


}
