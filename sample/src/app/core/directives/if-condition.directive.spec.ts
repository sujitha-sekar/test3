import { Component, TemplateRef, ViewContainerRef } from '@angular/core';
import { IfConditionDirective } from './if-condition.directive';
import { ComponentFixture, TestBed } from '@angular/core/testing';

@Component({
  template: ` <button mat-raised-button color="primary" (click)="onToggle()">Toggle</button>
  <h4 *appIfCondition="isShow">This is custom directive IF conditon!</h4>`
})
class TestComponent { }
let component: TestComponent;
let fixture: ComponentFixture<TestComponent>;
let templateRef: TemplateRef<any>;
let view: ViewContainerRef;
let element: any;

fdescribe('IfConditionDirective', () => {

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [IfConditionDirective, TestComponent]
    })
    fixture = TestBed.createComponent(TestComponent);
    component = fixture.componentInstance;
    element = fixture.debugElement.nativeElement.querySelectorAll('h4');
    fixture.detectChanges();
  })
  it('should create an instance', () => {
    const directive = new IfConditionDirective(templateRef, view);
    expect(directive).toBeTruthy();
  });


});
