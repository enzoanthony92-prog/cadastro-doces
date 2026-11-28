import { TestBed } from '@angular/core/testing';
import { Doce } from './doce';

describe('Doce', () => {
  let service: Doce;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Doce);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
