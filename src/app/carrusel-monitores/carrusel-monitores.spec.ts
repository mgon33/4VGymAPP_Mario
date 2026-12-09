import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CarruselMonitores } from './carrusel-monitores';

describe('CarruselMonitores', () => {
  let component: CarruselMonitores;
  let fixture: ComponentFixture<CarruselMonitores>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CarruselMonitores],
    }).compileComponents();

    fixture = TestBed.createComponent(CarruselMonitores);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
