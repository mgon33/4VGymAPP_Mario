import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MonitorAvatar } from './monitor-avatar';

describe('MonitorAvatar', () => {
  let component: MonitorAvatar;
  let fixture: ComponentFixture<MonitorAvatar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MonitorAvatar],
    }).compileComponents();

    fixture = TestBed.createComponent(MonitorAvatar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
