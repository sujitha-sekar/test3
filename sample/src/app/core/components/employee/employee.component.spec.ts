import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmployeeComponent } from './employee.component';
import { HttpClientModule } from '@angular/common/http';
import { CommonComponent } from '../common/common.component';
import { MatPaginatorModule } from '@angular/material/paginator';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule } from '@angular/material/table';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

fdescribe('EmployeeComponent', () => {
  let component: EmployeeComponent;
  let fixture: ComponentFixture<EmployeeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientModule, MatPaginatorModule, FormsModule, MatInputModule, ReactiveFormsModule, MatTableModule,
        BrowserAnimationsModule],
      declarations: [EmployeeComponent, CommonComponent]
    });
    fixture = TestBed.createComponent(EmployeeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call getData', () => {
    component.getData('data');
    expect(component.getData).toBeDefined();
  });

  it('should call getEmployeeData', () => {
    component.getEmployeeData('data');
    expect(component.getEmployeeData).toBeDefined();
  });
});
