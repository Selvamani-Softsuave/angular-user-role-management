import { AsyncPipe } from '@angular/common';
import { Pipe, PipeTransform } from '@angular/core';
import { Observable } from 'rxjs';

@Pipe({
  name: 'dateFormat',
  standalone: false,
  pure: false
})
export class DateFormatPipe implements PipeTransform {

  transform(value: Date | undefined): string {
    if (!value || value == undefined) return '';

    const now = new Date().getTime();
    const then = new Date(value).getTime();
    const diffInSeconds = Math.floor((now - then) / 1000);

    if (diffInSeconds < 0) return 'in the future';

    const intervals: { [key: string]: number } = {
      year: 31536000,
      month: 2592000,
      week: 604800,
      day: 86400,
      hour: 3600,
      minute: 60,
      second: 1
    };

    for (const unit in intervals) {
      const seconds = intervals[unit];
      const count = Math.floor(diffInSeconds / seconds);
      if (count > 0) {
        return count === 1 ? `${count} ${unit} ago` : `${count} ${unit}s ago`;
      }
    }

    return 'just now';
  }

}
