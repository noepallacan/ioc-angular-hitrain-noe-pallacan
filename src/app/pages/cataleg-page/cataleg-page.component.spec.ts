import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CatalegPage } from './cataleg-page.component';

describe('CatalegPage', () => {
  let component: CatalegPage;
  let fixture: ComponentFixture<CatalegPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CatalegPage],
    }).compileComponents();

    fixture = TestBed.createComponent(CatalegPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
