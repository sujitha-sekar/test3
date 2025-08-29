import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'dateFormate'
})
export class DateFormatePipe implements PipeTransform {

  transform(value: string): any {
    if (value) {
      const [hours, minutes] = value.split(':');
      const formattedHours = parseInt(hours, 10).toString();
      // const fminutes = parseInt(minutes, 10).toString();
      const fminutes = parseInt(minutes, 10).toString().padStart(2, '0');
      const result = `${formattedHours}h ${fminutes}m`
      return result;
    }
  }

}
