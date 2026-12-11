import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UsreDashboardComponent } from './usre-dashboard.component';

describe('UsreDashboardComponent', () => {
  let component: UsreDashboardComponent;
  let fixture: ComponentFixture<UsreDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UsreDashboardComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UsreDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
