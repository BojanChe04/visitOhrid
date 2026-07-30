import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LandmarksList } from './landmarks-list';

describe('LandmarksList', () => {
  let component: LandmarksList;
  let fixture: ComponentFixture<LandmarksList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LandmarksList],
    }).compileComponents();

    fixture = TestBed.createComponent(LandmarksList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
