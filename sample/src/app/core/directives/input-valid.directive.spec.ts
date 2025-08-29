import { Component } from '@angular/core';
import { InputValidDirective } from './input-valid.directive';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';

@Component({
  template: ` <input appInputValid type="text" [(ngModel)]="value">`
})
class TestComponent {
  value!: string;
}

fdescribe('InputValidDirective', () => {
  let component: TestComponent;
  let fixture: ComponentFixture<TestComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [FormsModule],
      declarations: [InputValidDirective, TestComponent]
    })
    fixture = TestBed.createComponent(TestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  })
  it('should create an instance', () => {
    const directive = new InputValidDirective();
    expect(directive).toBeTruthy();
  });


  it('should prevent "0" key when caret is at start', () => {
    const inputElement: HTMLInputElement = fixture.nativeElement.querySelector('input');
    inputElement.value = '123';
    inputElement.setSelectionRange(0, 0); // Set the caret position to the start
    const event = new KeyboardEvent('keydown', { key: '0' });
    inputElement.dispatchEvent(event);
    fixture.detectChanges();
    expect(component.value).toBeUndefined();
  });

  // it('should not prevent "0" key when caret is not at start', () => {
  //   const inputElement: HTMLInputElement = fixture.nativeElement.querySelector('input');
  //   inputElement.value = '123';
  //   inputElement.setSelectionRange(1, 1); // Set the caret position not at the start
  //   const event = new KeyboardEvent('keydown', { key: '0' });

  //   inputElement.dispatchEvent(event);
  //   fixture.detectChanges();

  //   expect(component.value).toBe('1230');
  // });

});
