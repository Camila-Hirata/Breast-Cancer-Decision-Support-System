import { TestBed } from '@angular/core/testing';

import { InqueritoService } from './inquerito.service';

describe('InqueritoService', () => {
  let service: InqueritoService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(InqueritoService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
