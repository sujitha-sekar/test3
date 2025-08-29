import { Component, ElementRef } from '@angular/core';
import { ExpanHostDirective } from './expan-host.directive';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { style } from '@angular/animations';

@Component({
  template: `<div class="head" appExpanHost>
  <h1>hello</h1>
</div>`
})
class TestComponent {

}
let component: TestComponent;
let fixture: ComponentFixture<TestComponent>;
let directive: ExpanHostDirective;
let el: ElementRef;

fdescribe('ExpanHostDirective', () => {

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TestComponent, ExpanHostDirective]
    });
    fixture = TestBed.createComponent(TestComponent);
    component = fixture.componentInstance;
    directive = fixture.debugElement.query(By.directive(ExpanHostDirective)).injector.get(ExpanHostDirective);
    el = fixture.debugElement.injector.get(ElementRef);
  })
  it('should create an instance', () => {
    const directive = new ExpanHostDirective(el);
    expect(directive).toBeTruthy();
  });

  it('should call constructor', () => {
    const directive = new ExpanHostDirective(el);
    directive.ngOnInit();
    expect(directive.ngOnInit).toBeDefined();
  });
});
