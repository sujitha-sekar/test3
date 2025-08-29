import { Directive, ElementRef, OnInit, Renderer2 } from '@angular/core';


@Directive({
  selector: '[appStyle]'
})
export class StyleDirective implements OnInit {

  constructor(private el: ElementRef,
    private renderer: Renderer2) {

    this.el.nativeElement.style.backgroundColor = "gray";
    this.el.nativeElement.style.fontWeight = "bold";
    this.el.nativeElement.style.padding = "10px";
  }

  ngOnInit(): void {
    this.renderer.setStyle(this.el.nativeElement, 'display', 'flex');
    this.renderer.addClass(this.el.nativeElement, 'page-container')
    this.renderer.setAttribute(this.el.nativeElement, 'title', 'this is a demo')
  }

}
