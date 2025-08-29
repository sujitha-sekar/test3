import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InputComponent } from './input.component';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { HighlightPipe } from '../../pipes/highlight.pipe';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

fdescribe('InputComponent', () => {
  let component: InputComponent;
  let fixture: ComponentFixture<InputComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [FormsModule, MatFormFieldModule, MatInputModule, BrowserAnimationsModule],
      declarations: [InputComponent, HighlightPipe]
    });
    fixture = TestBed.createComponent(InputComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call onKeyup', () => {
    component.onKeyup(2);
    expect(component.onKeyup).toBeDefined();
  });

  it('should call updateSearch', () => {
    const input = {
      target: {
        value: 'data'
      }
    }
    component.updateSearch(input);
    expect(component.updateSearch).toBeDefined();
  });
});
