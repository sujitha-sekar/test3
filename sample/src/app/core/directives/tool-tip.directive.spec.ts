import { Component, ElementRef, Renderer2 } from '@angular/core';
import { ToolTipDirective } from './tool-tip.directive';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';

@Component({
  template: `<button mat-raised-button color="warn" appToolTip [appToolTip]=" 'This is a demo Tool-Tip' ">Show</button>`
})

class TestComponent {

}
let component: TestComponent;
let fixture: ComponentFixture<TestComponent>;
let directive: ToolTipDirective;
let el: ElementRef;
let renderer: Renderer2;

fdescribe('ToolTipDirective', () => {

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ToolTipDirective, TestComponent]
    })
    fixture = TestBed.createComponent(TestComponent);
    component = fixture.componentInstance;
    directive = fixture.debugElement.query(By.directive(ToolTipDirective)).injector.get(ToolTipDirective);
    renderer = fixture.debugElement.injector.get(Renderer2);
    el = fixture.debugElement.query(By.directive(ToolTipDirective)).injector.get(ElementRef);
  })


  it('should call createToolTip', () => {
    const directive = new ToolTipDirective(el, renderer);
    directive.createToolTip();
    expect(directive.createToolTip).toBeDefined();
  });

  it('should call onMouseOver', () => {
    const directive = new ToolTipDirective(el, renderer);
    directive.onMouseOver();
    expect(directive.onMouseOver).toBeDefined();
  });

  it('should call onMouseOut', () => {
    const mouseOutElement = document.createElement('div');
    mouseOutElement.classList.add('MyTool');
    const querySelectorSpy = spyOn(el.nativeElement, 'querySelector').and.returnValue(mouseOutElement);
    const removeChildSpy = spyOn(renderer, 'removeChild');

    directive.onMouseOut();

    expect(querySelectorSpy).toHaveBeenCalledWith('.MyTool');
    expect(removeChildSpy).toHaveBeenCalledWith(el.nativeElement, mouseOutElement);
  });
});
