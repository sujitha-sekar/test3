import { Directive, Input, OnChanges, TemplateRef, ViewContainerRef } from '@angular/core';

@Directive({
  selector: '[appIfCondition]'
})
export class IfConditionDirective implements OnChanges {

  @Input() appIfCondition!: boolean;

  // @Input() set appIfCondition(condition: boolean) {
  //   if(condition) {
  //         this.vcRef.createEmbeddedView(this.templateRef);
  //       }else{
  //         this.vcRef.clear();
  //       }
  // }

  constructor(private templateRef: TemplateRef<any>,
    private vcRef: ViewContainerRef) { }

  ngOnChanges() {
    if (this.appIfCondition) {
      this.vcRef.createEmbeddedView(this.templateRef);
    } else {
      this.vcRef.clear();
    }
  };

}
