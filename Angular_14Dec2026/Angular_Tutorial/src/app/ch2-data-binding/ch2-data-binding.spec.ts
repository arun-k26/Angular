import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Ch2DataBinding } from './ch2-data-binding';

describe('Ch2DataBinding', () => {
  let component: Ch2DataBinding;
  let fixture: ComponentFixture<Ch2DataBinding>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ch2DataBinding],
    }).compileComponents();

    fixture = TestBed.createComponent(Ch2DataBinding);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
