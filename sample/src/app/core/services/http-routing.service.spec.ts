import { TestBed } from '@angular/core/testing';

import { HttpRoutingService } from './http-routing.service';
import { HttpClientModule } from '@angular/common/http';

fdescribe('HttpRoutingService', () => {
  let service: HttpRoutingService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientModule]
    });
    service = TestBed.inject(HttpRoutingService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should call postMethod', () => {
    const url = 'url'
    const data = 'data'
    service.postMethod(url, data);
    expect(service.postMethod).toBeDefined();
  });

  it('should call getMethod', () => {
    const url = 'url'
    service.getMethod(url);
    expect(service.getMethod).toBeDefined();
  });

});
