import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LandmarkDetail } from './landmark-detail';

describe('LandmarkDetail', () => {
  let component: LandmarkDetail;
  let fixture: ComponentFixture<LandmarkDetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LandmarkDetail],
    }).compileComponents();

    fixture = TestBed.createComponent(LandmarkDetail);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
