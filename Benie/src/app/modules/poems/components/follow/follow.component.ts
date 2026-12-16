import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'app-follow',
    templateUrl: './follow.component.html',
    styleUrls: ['./follow.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class FollowComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
