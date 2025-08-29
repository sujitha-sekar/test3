import { Component, ElementRef, Renderer2 } from '@angular/core';
import { StyleDirective } from './style.directive';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';

@Component({
  template: ` <div appStyle></div>`
})
class TestComponent { }
let component: TestComponent;
let fixture: ComponentFixture<TestComponent>;
let directive: StyleDirective;
let el: ElementRef;
let renderer: Renderer2;

fdescribe('StyleDirective', () => {

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [StyleDirective, TestComponent]
    })
    fixture = TestBed.createComponent(TestComponent);
    component = fixture.componentInstance;
    directive = fixture.debugElement.query(By.directive(StyleDirective)).injector.get(StyleDirective);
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
