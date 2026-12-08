import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BloqueLibre } from './bloque-libre';

describe('BloqueLibre', () => {
  let component: BloqueLibre;
  let fixture: ComponentFixture<BloqueLibre>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BloqueLibre],
    }).compileComponents();

    fixture = TestBed.createComponent(BloqueLibre);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
