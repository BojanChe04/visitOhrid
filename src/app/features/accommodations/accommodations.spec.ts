import { TestBed } from '@angular/core/testing';

import { Accommodations } from './accommodations';

describe('Accommodations', () => {
  let service: Accommodations;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Accommodations);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
