import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'app-reset-confirmed',
    templateUrl: './reset-confirmed.component.html',
    styleUrls: ['./reset-confirmed.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class ResetConfirmedComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
