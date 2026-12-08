import { ElementRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ScrollRevealDirective } from './scroll-reveal';

describe('ScrollRevealDirective', () => {
  it('should create an instance', () => {
    TestBed.configureTestingModule({
      providers: [
        { provide: ElementRef, useValue: new ElementRef(document.createElement('div')) },
      ],
    });
    const directive = TestBed.runInInjectionContext(() => new ScrollRevealDirective());
    expect(directive).toBeTruthy();
  });
});
