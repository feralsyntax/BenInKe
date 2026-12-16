import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'app-add-reaction',
    templateUrl: './add-reaction.component.html',
    styleUrls: ['./add-reaction.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class AddReactionComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
