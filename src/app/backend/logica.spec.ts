import { TestBed } from '@angular/core/testing';

import { Logica } from './logica';

describe('Logica', () => {
  let service: Logica;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Logica);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
