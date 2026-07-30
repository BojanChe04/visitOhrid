import { Pipe, PipeTransform } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Pipe({
  name: 'linkify',
  standalone: true
})
export class LinkifyPipe implements PipeTransform {
  constructor(private sanitizer: DomSanitizer) {}

  transform(value: string | null): SafeHtml {
    if (!value) {
      return '';
    }

    const urlRegex = /(https?:\/\/[^\s]+)/g;

    const linked = value.replace(urlRegex, function (url: string) {
      return '<a href="' + url + '" target="_blank" class="event-row__link">' + url + '</a>';
    });

    return this.sanitizer.bypassSecurityTrustHtml(linked);
  }
}
