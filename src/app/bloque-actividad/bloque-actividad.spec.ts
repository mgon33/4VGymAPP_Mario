import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BloqueActividad } from './bloque-actividad';

describe('BloqueActividad', () => {
  let component: BloqueActividad;
  let fixture: ComponentFixture<BloqueActividad>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BloqueActividad],
    }).compileComponents();

    fixture = TestBed.createComponent(BloqueActividad);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
