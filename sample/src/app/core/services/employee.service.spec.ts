import { TestBed } from '@angular/core/testing';

import { EmployeeService } from './employee.service';
import { HttpClientModule } from '@angular/common/http';
import { HttpRoutingService } from './http-routing.service';
import { of } from 'rxjs';

fdescribe('EmployeeService', () => {
  let service: EmployeeService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientModule]
    });
    service = TestBed.inject(EmployeeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
  it('should call getPost', () => {
    service.getPost();
    expect(service.getPost).toBeDefined();
  });
  it('should call getDesignation', () => {
    service.getDesignation();
    expect(service.getDesignation).toBeDefined();
  });
  it('should call getRole', () => {
    service.getRole();
    expect(service.getRole).toBeDefined();
  });
  it('should call getEmployees', () => {
    service.getEmployees();
    expect(service.getEmployees).toBeDefined();
  });
  it('should call createEmployee', () => {
    const data = 'data';
    service.createEmployee(data);
    expect(service.createEmployee).toBeDefined();
  });
  it('should call deleteEmployee', () => {
    const data = 'data';
    service.deleteEmployee(data);
    expect(service.deleteEmployee).toBeDefined();
  });
  it('should call getEmployee', () => {
    const data = 'data';
    service.getEmployee(data);
    expect(service.getEmployee).toBeDefined();
  });
  it('should call updateEmployee', () => {
    const data = 'data';
    service.updateEmployee(data);
    expect(service.updateEmployee).toBeDefined();
  });
});
