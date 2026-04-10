import { Directive, Input, ElementRef, Renderer2, OnChanges } from '@angular/core';

@Directive({
  selector: '[appAccountStatus]',
  standalone: true,
})
export class AccountStatusDirective implements OnChanges {
  @Input() appAccountStatus: boolean = true;

  constructor(private elementRef: ElementRef, private renderer: Renderer2) {}

  ngOnChanges(): void {
    const elementRef = this.elementRef.nativeElement;
    if (this.appAccountStatus) {
      this.renderer.removeClass(elementRef, 'account-inactive');
      this.renderer.addClass(elementRef, 'account-active');
      this.renderer.setStyle(elementRef, 'cursor', 'pointer');
      this.renderer.setStyle(elementRef, 'opacity', '1');
    } else {
      this.renderer.removeClass(elementRef, 'account-active');
      this.renderer.addClass(elementRef, 'account-inactive');
      this.renderer.setStyle(elementRef, 'cursor', 'not-allowed');
      this.renderer.setStyle(elementRef, 'opacity', '0.5');
    }
  }
}
