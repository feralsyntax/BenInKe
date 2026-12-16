import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'app-poem-footer',
    templateUrl: './poem-footer.component.html',
    styleUrls: ['./poem-footer.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class PoemFooterComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
