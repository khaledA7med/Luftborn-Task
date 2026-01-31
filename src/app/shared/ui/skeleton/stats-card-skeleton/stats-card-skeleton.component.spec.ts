import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StatsCardSkeletonComponent } from './stats-card-skeleton.component';

describe('StatsCardSkeletonComponent', () => {
  let component: StatsCardSkeletonComponent;
  let fixture: ComponentFixture<StatsCardSkeletonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StatsCardSkeletonComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StatsCardSkeletonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
