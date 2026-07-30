import { TestBed } from '@angular/core/testing';

import { Landmarks } from './landmarks';

describe('Landmarks', () => {
  let service: Landmarks;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Landmarks);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
