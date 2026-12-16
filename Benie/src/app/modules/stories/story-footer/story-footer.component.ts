import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'app-story-footer',
    templateUrl: './story-footer.component.html',
    styleUrls: ['./story-footer.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class StoryFooterComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
