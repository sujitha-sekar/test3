import { Directive, ElementRef, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appInput]'
})
export class InputDirective {

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngOnInit() {
    const inputElement = this.renderer.createElement('input');
    this.renderer.appendChild(this.el.nativeElement, inputElement);
  }

}
