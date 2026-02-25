import { TestBed } from '@angular/core/testing';
import { LocalStorageService } from './local-storage.service';

describe('LocalStorageService', () => {
  let service: LocalStorageService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LocalStorageService);
    localStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should save and load a value', () => {
    service.save('key', 'value');
    expect(service.load('key')).toBe('value');
  });

  it('should return null for a missing key', () => {
    expect(service.load('missing')).toBeNull();
  });

  it('should remove a value', () => {
    service.save('key', 'value');
    service.remove('key');
    expect(service.load('key')).toBeNull();
  });
});