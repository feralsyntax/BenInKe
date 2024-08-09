import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Subscriber } from 'src/app/classes/subscriber/subscriber';
import { ReqHandlerService } from 'src/app/helpers/requests/req-handler.service';
import { environment } from 'src/environments/environment';

const apiURL = `${environment.baseURL}/api/`;

@Injectable({
  providedIn: 'root',
})
export class UserService {
  sub = apiURL + 'newsletter/unsubscribe/';

  constructor(private handler: ReqHandlerService) {}

  unsubscribe(email: string): Observable<Subscriber> {
    return this.handler.handleDEL<Subscriber>(this.sub + email);
  }
}
