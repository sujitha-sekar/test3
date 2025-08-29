import { Directive, ElementRef, Input, Renderer2, HostListener } from '@angular/core';

@Directive({
  selector: '[appToolTip]'
})
export class ToolTipDirective {

  constructor(private el: ElementRef, private renderer: Renderer2) { }

  @Input('appToolTip') tooltipContent: string = '';

  createToolTip() {
    const toolTip = this.renderer.createElement('div');
    const text = this.renderer.createText(this.tooltipContent);
    this.renderer.appendChild(toolTip, text);
    this.renderer.addClass(toolTip, 'MyTool');
    this.renderer.setStyle(toolTip, 'color', 'red');
    this.renderer.setStyle(toolTip, 'background-color', 'black')
    return toolTip;
  }

  @HostListener('mouseover')
  onMouseOver() {
    // console.log('mouse in');
    const mouseIn = this.createToolTip();
    this.renderer.appendChild(this.el.nativeElement, mouseIn);
  }

  @HostListener('mouseout')
  onMouseOut() {
    // console.log('mouse out');
    const mouseOut = this.el.nativeElement.querySelector('.MyTool');
    this.renderer.removeChild(this.el.nativeElement, mouseOut);
  }

}
