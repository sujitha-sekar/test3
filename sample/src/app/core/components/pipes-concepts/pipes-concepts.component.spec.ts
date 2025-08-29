import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PipesConceptsComponent } from './pipes-concepts.component';
import { AgePipe } from '../../pipes/age.pipe';
import { FilterPipe } from '../../pipes/filter.pipe';
import { CalDatesPipe } from '../../pipes/cal-dates.pipe';
import { DateFormatePipe } from '../../pipes/date-formate.pipe';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { PercentPipe } from '../../pipes/percent.pipe';

fdescribe('PipesConceptsComponent', () => {
  let component: PipesConceptsComponent;
  let fixture: ComponentFixture<PipesConceptsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [FormsModule, MatInputModule],
      declarations: [PipesConceptsComponent, AgePipe, FilterPipe, CalDatesPipe, DateFormatePipe, PercentPipe]
    });
    fixture = TestBed.createComponent(PipesConceptsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
