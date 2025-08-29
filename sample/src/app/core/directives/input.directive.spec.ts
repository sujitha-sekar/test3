import { Component, ElementRef, Renderer2 } from '@angular/core';
import { InputDirective } from './input.directive';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';

@Component({
  template: ` <div appInput></div>`
})
class TestComponent { }
let component: TestComponent;
let fixture: ComponentFixture<TestComponent>;
let directive: InputDirective;
let el: ElementRef;
let renderer: Renderer2

fdescribe('InputDirective', () => {

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [InputDirective, TestComponent]
    })
    fixture = TestBed.createComponent(TestComponent);
    component = fixture.componentInstance;
    directive = fixture.debugElement.query(By.directive(InputDirective)).injector.get(InputDirective);
    el = fixture.debugElement.injector.get(ElementRef);
    renderer = fixture.debugElement.injector.get(Renderer2);
  })

  it('should create an instance', () => {
    expect(directive).toBeTruthy();
  });

  it('should call ngOnInit', () => {
    directive.ngOnInit();
    expect(directive.ngOnInit).toBeDefined();
  });
});
