import { Component, Input, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'app-nav',
    templateUrl: './nav.component.html',
    styleUrls: ['./nav.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class NavComponent implements OnInit {
  @Input() titleValue: (text: any) => void;
  @Input() searchText: any;
  @Input() searchResults: any;

  constructor() { }

  ngOnInit(): void {
  }
  reload(){
    setTimeout(() => {
      location.reload();
    },3)
  }

}
