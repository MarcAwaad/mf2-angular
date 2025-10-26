import { Component, Inject, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { CommonModule, DOCUMENT } from '@angular/common';

@Component({
  selector: 'app-presentation-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="presentations">
      <h2>Presentations</h2>
      <div *ngFor="let pres of presentations" 
           (click)="openPresentation(pres.id)"
           class="presentation-item">
        <h3>{{pres.title}}</h3>
      </div>
    </div>
  `,
  styles: [`
    .presentation-item {
      cursor: pointer;
      padding: 1rem;
      margin: 0.5rem 0;
      border: 1px solid #ddd;
      border-radius: 4px;
    }
    .presentation-item:hover {
      background: #f5f5f5;
    }
  `]
})
export class PresentationListComponent implements OnInit {
  presentations: any[] = [];

  constructor(
    @Inject(DOCUMENT) private document: Document,
    private http: HttpClient,
    private router: Router
  ) {}

  ngOnInit() {
    this.http.get<any[]>('http://localhost:3000/api/slides.json')
      .subscribe(data => this.presentations = data);
  }

  openPresentation(id: string) {
    this.router.navigate(['/presentation', id]);
  }
}