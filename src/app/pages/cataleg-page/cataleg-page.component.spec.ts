import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CatalegPageComponent } from './cataleg-page.component';
import { provideRouter } from '@angular/router';

describe('CatalegPage', () => {
  let component: CatalegPageComponent;
  let fixture: ComponentFixture<CatalegPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CatalegPageComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(CatalegPageComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
