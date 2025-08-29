import { DateFormatePipe } from './date-formate.pipe';

describe('DateFormatePipe', () => {

  let pipe: DateFormatePipe;
  it('create an instance', () => {
    const pipe = new DateFormatePipe();
    expect(pipe).toBeTruthy();
  });


  it('should format the value when not empty', () => {
    const pipe = new DateFormatePipe();
    const date = '02:05:00';
    const result = pipe.transform(date);
    expect(result).toBe('2h 05m');
  });

});
