import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RicercaMain } from './ricerca-main';

describe('RicercaMain', () => {
  let component: RicercaMain;
  let fixture: ComponentFixture<RicercaMain>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RicercaMain]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RicercaMain);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
