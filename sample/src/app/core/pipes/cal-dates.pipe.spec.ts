import { TestBed } from '@angular/core/testing';
import { CalDatesPipe } from './cal-dates.pipe';

fdescribe('CalDatesPipe', () => {
  let pipe: CalDatesPipe

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CalDatesPipe]
    })
    pipe = new CalDatesPipe();
  })


  it('create instance first if', () => {
    const startDate = new Date('06.06.2002');
    const endDate = new Date('05.05.2022');
    pipe.transform(startDate, endDate);
    expect(pipe.transform).toBeDefined();
  });




});
