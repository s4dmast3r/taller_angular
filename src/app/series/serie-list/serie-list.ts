import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Serie } from '../serie';
import { SerieService } from '../serie.service';

@Component({
  selector: 'app-serie-list',
  imports: [CommonModule],
  templateUrl: './serie-list.html',
  styleUrl: './serie-list.css',
})
export class SerieListComponent implements OnInit {
  series: Serie[] = [];
  selectedSerie: Serie | null = null;
  averageSeasons = 0;

  constructor(private serieService: SerieService) {}

  ngOnInit(): void {
    this.serieService.getSeries().subscribe((series) => {
      this.series = series;
      this.averageSeasons = this.calculateAverageSeasons(series);
    });
  }

  selectSerie(serie: Serie): void {
    this.selectedSerie = serie;
  }

  private calculateAverageSeasons(series: Serie[]): number {
    if (series.length === 0) {
      return 0;
    }

    const totalSeasons = series.reduce(
      (total, serie) => total + serie.seasons,
      0,
    );

    return totalSeasons / series.length;
  }
}
