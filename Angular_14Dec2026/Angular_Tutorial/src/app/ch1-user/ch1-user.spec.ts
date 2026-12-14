import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Ch1User } from './ch1-user';

describe('Ch1User', () => {
  let component: Ch1User;
  let fixture: ComponentFixture<Ch1User>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ch1User],
    }).compileComponents();

    fixture = TestBed.createComponent(Ch1User);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
