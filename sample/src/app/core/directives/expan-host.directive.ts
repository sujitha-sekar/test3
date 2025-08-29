import { Directive, ElementRef, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appExpanHost]'
})
export class ExpanHostDirective {

  constructor(private el: ElementRef) {
  }
  ngOnInit() {

    this.el.nativeElement.style.backgroundColor = "gray";
  }
}



