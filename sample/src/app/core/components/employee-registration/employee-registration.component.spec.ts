import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmployeeRegistrationComponent } from './employee-registration.component';
import { FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { IfConditionDirective } from '../../directives/if-condition.directive';
import { ToolTipDirective } from '../../directives/tool-tip.directive';

fdescribe('EmployeeRegistrationComponent', () => {
  let component: EmployeeRegistrationComponent;
  let fixture: ComponentFixture<EmployeeRegistrationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [FormsModule, MatInputModule],
      declarations: [EmployeeRegistrationComponent, IfConditionDirective, ToolTipDirective]
    });
    fixture = TestBed.createComponent(EmployeeRegistrationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call onToggle', () => {
    component.onToggle();
    expect(component.onToggle).toBeDefined();
  });

  it('shoudl call show', () => {
    component.show();
    expect(component.show).toBeDefined();
  });
});
