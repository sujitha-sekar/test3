import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'calDates'
})
export class CalDatesPipe implements PipeTransform {

  transform(startingDate: Date, endingDate: Date): any {
    const diffMilliseconds = startingDate.getTime() - endingDate.getTime();
    const diffSeconds = Math.floor(diffMilliseconds / 1000);
    const diffMinutes = Math.floor(diffSeconds / 60);
    const diffHours = Math.floor(diffMinutes / 60);
    const diffDays = Math.floor(diffHours / 24);
    const time = diffDays + ' Days ' + diffHours + ' Hours ' + diffMinutes + ' Minutes ' + diffSeconds + ' Seconds '
    // console.log('Time: ', time)
    return time
  }
}
