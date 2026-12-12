import { Directive, HostListener, Input } from '@angular/core';

@Directive({
  selector: '[appDropdown]'
})
export class DropdownDirective {


  @Input() className : string = 'show'
  constructor() { }

  @HostListener('click',['$event'])
  onclick  (eve:Event){

  }

}
