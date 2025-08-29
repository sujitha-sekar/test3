import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'percent'
})
export class PercentPipe implements PipeTransform {

  transform(value: number, TotalMarks: number, decimal: number): any {
    return (value / TotalMarks * 100).toFixed(decimal);
  }

}
