import { HighlightPipe } from './highlight.pipe';


fdescribe('HighlightPipe', () => {
  let pipe: HighlightPipe;

  beforeEach(() => {
    pipe = new HighlightPipe();
  });

  it('should return the original value when args is not provided', () => {
    const value = 'Hello World';
    const args = undefined;
    const result = pipe.transform(value, args);
    expect(result).toEqual(value);
  });

  it('should highlight the matched value with <mark> tags', () => {
    const value = 'Hello World';
    const args = 'World';
    const result = pipe.transform(value, args);
    expect(result).toEqual('Hello <mark>World</mark>');
  });

  it('should return the original value when there is no match', () => {
    const value = 'Hello World';
    const args = 'Foo';
    const result = pipe.transform(value, args);
    expect(result).toEqual(value);
  });
});

