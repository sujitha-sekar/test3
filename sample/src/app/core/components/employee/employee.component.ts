import { Component, OnInit } from '@angular/core';
import { EmployeeService } from '../../services/employee.service';

export class Array {
  id!: number
  firstName!: string
}
@Component({
  selector: 'app-employee',
  templateUrl: './employee.component.html',
  styleUrls: ['./employee.component.scss']
})
export class EmployeeComponent implements OnInit {

  constructor(private employeeService: EmployeeService) { }


  colList = ['id', 'firstName', 'email', 'roleId'];
  rowList: any[] = [];
  dataArray: Array[] = [];
  getMessage!: string;

  ngOnInit(): void {
    this.employeeService.getEmployees().subscribe((res: any) => {
      console.log('Employee: ', res);
      this.rowList = res.response;
    })
  };

  getData(data: string) {
    console.log(data);
    this.getMessage = data;
  }

  getEmployeeData(data: any) {
    console.log('getEmployeeData: ', data);
    this.dataArray = data.firstName
  }
}
