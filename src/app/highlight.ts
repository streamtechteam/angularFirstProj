import { Directive, ElementRef, HostListener, Input } from "@angular/core";

@Directive({
  selector: "[appHighlight]",
})
export class Highlight {
  @Input("appHighlight") highlightColor: string = "white";
  constructor(private ef: ElementRef) {
    // ef.nativeElement.style.backgroundColor = "yellow";
  }

  @HostListener("mouseenter") onMouseEnter() {
    this.ef.nativeElement.style.backgroundColor = this.highlightColor;
  }

  @HostListener("mouseleave") onMouseLeave() {
    this.ef.nativeElement.style.backgroundColor = "yellow";
  }
}
