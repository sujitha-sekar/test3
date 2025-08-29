import { FilterPipe } from './filter.pipe';

fdescribe('FilterPipe', () => {
  let pipe: FilterPipe;

  beforeEach(() => {
    pipe = new FilterPipe();
  });

  it('should return an empty array when value is falsy', () => {
    const array = null;
    const searchText = 'Hello';
    const result = pipe.transform(array as any, searchText);
    expect(result).toEqual([]);
  });
  it('should filter the array based on the search text', () => {
    const array = ['English', 'Tamil', 'Maths', 'Biology', 'History'];
    const searchText = 'English';
    const pipe = new FilterPipe();
    const result = pipe.transform(array, searchText);
    expect(result).toEqual(['English']);
  });


  it('should filter the array case-insensitively', () => {
    const array = ['English', 'Tamil', 'Maths', 'Biology', 'History'];
    const searchText = 'mat';
    const result = pipe.transform(array, searchText);
    expect(result).toEqual(['Maths']);
  });

  // Add more 
});
