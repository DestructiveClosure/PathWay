import { TestBed } from '@angular/core/testing';
import { GuardPref } from './guard-pref';

describe('GuardPref', () => {
  let service: GuardPref;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GuardPref);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
