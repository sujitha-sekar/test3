import { Injectable } from '@angular/core';
import { HttpRoutingService } from './http-routing.service';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  constructor(private httpRoutingService: HttpRoutingService) { }

  getPost() {
    return this.httpRoutingService.getMethod('posts');
  }

  getDesignation() {
    return this.httpRoutingService.getMethod('getDesignation');
  }

  getRole() {
    return this.httpRoutingService.getMethod('getRole');
  }
  createEmployee(data: any) {
    return this.httpRoutingService.postMethod('createEmployee', data);
  }

  getEmployees() {
    return this.httpRoutingService.getMethod('getEmployees');
  }
  deleteEmployee(data: any) {
    return this.httpRoutingService.postMethod('deleteEmployee', data);
  }
  getEmployee(data: any) {
    return this.httpRoutingService.postMethod('getEmployee', data);
  }
  updateEmployee(data: any) {
    return this.httpRoutingService.postMethod('updateEmployee', data);
  }
}
