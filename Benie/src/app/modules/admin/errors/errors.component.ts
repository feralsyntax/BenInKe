import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import * as Notiflix from 'notiflix';
import { MessageService } from '../services/errors/message.service';

@Component({
    selector: 'app-errors',
    templateUrl: './errors.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class ErrorsComponent implements OnInit {
  err: any;

  constructor(
    public messageS:MessageService,
  ) { }

  ngOnInit(): void {
  }

}
