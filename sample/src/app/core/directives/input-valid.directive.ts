import { Directive, HostListener } from '@angular/core';

@Directive({
  selector: '[appInputValid]'
})
export class InputValidDirective {

  constructor() { }
  @HostListener("keydown", ["$event"])
  onKeydown(element: any) {
    console.log('element: ', element);
    // console.log(element.target.selectionStart);
    if (element.target.selectionStart === 0 && element.key === "0") {
      return false;
    }
  }

}
