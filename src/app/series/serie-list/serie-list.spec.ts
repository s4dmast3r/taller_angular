import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Serie } from '../serie';
import { SERIES_API_URL } from '../serie.service';

import { SerieListComponent } from './serie-list';

describe('SerieListComponent', () => {
  let component: SerieListComponent;
  let fixture: ComponentFixture<SerieListComponent>;
  let httpMock: HttpTestingController;

  const mockSeries: Serie[] = [
    new Serie(
      1,
      'Breaking Bad',
      'AMC',
      5,
      'Description',
      'https://example.com/breaking-bad',
      'https://example.com/poster-1.jpg',
    ),
    new Serie(
      2,
      'Game of Thrones',
      'HBO',
      7,
      'Description',
      'https://example.com/game-of-thrones',
      'https://example.com/poster-2.jpg',
    ),
  ];

  const localizedMockSeries: Serie[] = [
    new Serie(
      1,
      'Breaking Bad',
      'AMC',
      5,
      'Ambientada y filmada en Albuquerque, Nuevo Mexico, la serie cuenta la historia de Walter White, un profesor de quimica de secundaria con problemas economicos y emocionales que es diagnosticado con cancer de pulmon.',
      'https://example.com/breaking-bad',
      'https://example.com/poster-1.jpg',
    ),
    new Serie(
      2,
      'Juego de tronos',
      'HBO',
      7,
      'Drama de fantasia estadounidense centrado en la lucha por el poder entre familias nobles en los Siete Reinos de Westeros.',
      'https://example.com/game-of-thrones',
      'https://example.com/poster-2.jpg',
    ),
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SerieListComponent],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(SerieListComponent);
    component = fixture.componentInstance;
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should create', () => {
    fixture.detectChanges();
    httpMock.expectOne(SERIES_API_URL).flush(mockSeries);
    expect(component.series).toEqual(localizedMockSeries);
    expect(component.averageSeasons).toBe(6);
    expect(component).toBeTruthy();
  });

  it('should calculate the seasons average and show the selected series detail', () => {
    component.series = localizedMockSeries;
    component.averageSeasons = 6;
    fixture.detectChanges();
    httpMock.expectOne(SERIES_API_URL).flush(mockSeries);

    const buttons = fixture.nativeElement.querySelectorAll('button');
    buttons[1].click();
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Promedio de temporadas: 6');
    expect(compiled.querySelector('.card-title')?.textContent).toContain(
      'Juego de tronos',
    );
    expect(compiled.querySelector('.text-danger')?.textContent?.trim()).toBe(
      '7',
    );
  });
});
