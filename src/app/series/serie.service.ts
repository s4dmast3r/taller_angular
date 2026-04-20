import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Serie } from './serie';

export const SERIES_API_URL =
  'https://gist.githubusercontent.com/josejbocanegra/8490b48961a69dcd2bfd8a360256d0db/raw/34ff30dbc32392a69eb0e08453a3fc975a3890f0/series.json';

const SERIES_TRANSLATIONS: Record<
  string,
  { name: string; description: string }
> = {
  'Breaking Bad': {
    name: 'Breaking Bad',
    description:
      'Ambientada y filmada en Albuquerque, Nuevo Mexico, la serie cuenta la historia de Walter White, un profesor de quimica de secundaria con problemas economicos y emocionales que es diagnosticado con cancer de pulmon.',
  },
  'Orange Is the New Black': {
    name: 'El naranja es el nuevo negro',
    description:
      'La serie gira al comienzo alrededor de Piper Chapman, una mujer de treinta y tantos anos que vive en Nueva York y es condenada a 15 meses en la penitenciaria de Litchfield.',
  },
  'Game of Thrones': {
    name: 'Juego de tronos',
    description:
      'Drama de fantasia estadounidense centrado en la lucha por el poder entre familias nobles en los Siete Reinos de Westeros.',
  },
  'The Big Bang Theory': {
    name: 'La teoria del Big Bang',
    description:
      'Leonard y Sheldon son fisicos brillantes, genios en el laboratorio pero socialmente torpes fuera de el. Su vecina Penny y su grupo de amigos iran cambiando sus vidas por completo.',
  },
  Sherlock: {
    name: 'Sherlock',
    description:
      'Sherlock muestra al detective consultor Sherlock Holmes resolviendo distintos misterios en el Londres actual junto a su companero y amigo, el doctor John Watson.',
  },
  'A Very English Scandal': {
    name: 'Un escandalo muy ingles',
    description:
      'Miniserie britanica de comedia dramatica basada en hechos reales e inspirada en el libro de John Preston sobre un escandalo politico en el Reino Unido.',
  },
};

@Injectable({
  providedIn: 'root',
})
export class SerieService {
  constructor(private http: HttpClient) {}

  getSeries(): Observable<Serie[]> {
    return this.http.get<Serie[]>(SERIES_API_URL).pipe(
      map((series) => series.map((serie) => this.translateSerie(serie))),
    );
  }

  private translateSerie(serie: Serie): Serie {
    const translation = SERIES_TRANSLATIONS[serie.name];

    if (!translation) {
      return serie;
    }

    return new Serie(
      serie.id,
      translation.name,
      serie.channel,
      serie.seasons,
      translation.description,
      serie.webpage,
      serie.poster,
    );
  }
}
