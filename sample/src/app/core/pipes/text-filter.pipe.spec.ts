import { TextFilterPipe } from './text-filter.pipe';

fdescribe('TextFilterPipe', () => {

  let pipe: TextFilterPipe;

  beforeEach(() => {
    pipe = new TextFilterPipe()
  })
  it('create an instance', () => {
    const pipe = new TextFilterPipe();
    expect(pipe).toBeTruthy();
  });

  it('should return an empty array when value is falsy', () => {
    const array = null;
    const searchText = 'Hello';
    const result = pipe.transform(array as any, searchText);
    expect(result).toBeNull()
  });

  it('should filter the array based on the search text', () => {
    const array = ['English', 'Tamil', 'Maths', 'Biology', 'History'];
    const searchText = '';
    const pipe = new TextFilterPipe();
    const result = pipe.transform(array, searchText);
    expect(result).toEqual(array);
  });
  it('should filter the array based on the search text', () => {
    const array = ['English', 'Tamil', 'Maths', 'Biology', 'History'];
    const searchText = 'English';
    const pipe = new TextFilterPipe();
    const result = pipe.transform(array, searchText);
    expect(result).toEqual(['English']);
  });


  it('should filter the array case-insensitively', () => {
    const array = ['English', 'Tamil', 'Maths', 'Biology', 'History'];
    const searchText = 'mat';
    const result = pipe.transform(array, searchText);
    expect(result).toEqual(['Maths']);
  });
});
