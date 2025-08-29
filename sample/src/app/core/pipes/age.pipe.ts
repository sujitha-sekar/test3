import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'age'
})
export class AgePipe implements PipeTransform {

  transform(value: any): any {
    console.log('value: ', value);
    let currentYear = new Date().getFullYear();
    let userYear = new Date(value).getFullYear();
    const result = currentYear - userYear;
    return result;
  }

}
