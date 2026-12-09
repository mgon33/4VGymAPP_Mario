import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TarjetaMonitor } from './tarjeta-monitor';

describe('TarjetaMonitor', () => {
  let component: TarjetaMonitor;
  let fixture: ComponentFixture<TarjetaMonitor>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TarjetaMonitor],
    }).compileComponents();

    fixture = TestBed.createComponent(TarjetaMonitor);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
