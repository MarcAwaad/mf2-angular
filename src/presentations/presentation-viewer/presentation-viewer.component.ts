import { Component, Inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';

@Component({
  selector: 'app-presentation-viewer',
  standalone: true,
  imports: [],
  templateUrl: './presentation-viewer.component.html',
  styleUrl: './presentation-viewer.component.css'
})
export class PresentationViewerComponent {

constructor(@Inject(DOCUMENT) private document: Document) {}

}
