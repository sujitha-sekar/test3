import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class HttpRoutingService {
 apiUrl="http://localhost:3000/"
  constructor(private http: HttpClient) { }

  getMethod(url: string) {
    return this.http.get(this.apiUrl + 'v1/' + url);
  }

  postMethod(url: string, data: any) {
    return this.http.post(this.apiUrl + 'v1/' + url, data);
  }
}
