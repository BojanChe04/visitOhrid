import { TestBed } from '@angular/core/testing';

import { TripPlanner } from './trip-planner';

describe('TripPlanner', () => {
  let service: TripPlanner;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TripPlanner);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
