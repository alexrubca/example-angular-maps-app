import { AfterViewInit, Component, ElementRef, input, signal, viewChild } from '@angular/core';
import mapboxgl from 'mapbox-gl';

@Component({
  selector: 'app-mini-map',
  imports: [],
  templateUrl: './mini-map.html',
  styles: `
    div {
      height: 260px;
      width: 100%;
    }
  `
})
export class MiniMap implements AfterViewInit {
  divElement = viewChild<ElementRef>('map');
  map = signal<mapboxgl.Map | null>(null);
  coordinates = input.required<{ lng: number; lat: number; }>();
  zoom = input<number>(15);

  async ngAfterViewInit() {
    if (!this.divElement()?.nativeElement) return;

    const element = await this.divElement()?.nativeElement;
    const { lng, lat } = this.coordinates();

    const map = new mapboxgl.Map({
      container: element, // container ID
      style: 'mapbox://styles/mapbox/streets-v12', // style URL
      center: [lng, lat], // starting position [lng, lat]
      zoom: this.zoom(), // starting zoom
      interactive: false,
      pitch: 30,
    });

    new mapboxgl.Marker({
      draggable: false,
      color: '#000',
    }).setLngLat([lng, lat]).addTo(map!);

    this.map.set(map);
  }


}
