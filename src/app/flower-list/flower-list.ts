import {Component, OnDestroy} from '@angular/core';
import {FlowerData} from '../flower-data';
import {AsyncPipe} from '@angular/common';
import {Observable, Subscription} from 'rxjs';
import {Flower} from '../json-structure';
import {RouterLink} from '@angular/router';


@Component({
  selector: 'app-catalog',
  imports: [
    AsyncPipe,
    RouterLink
  ],
  templateUrl: './flower-list.html',
  styleUrl: './flower-list.css',
})
export class FlowerList implements OnDestroy{

  flowers: Flower[] = [];
  flowersSub: Subscription | undefined;

  constructor(public flowerData: FlowerData) {
    this.flowersSub = flowerData.getFlowerList().subscribe(
      flowers => this.flowers = flowers
    );
  }

  ngOnDestroy() {
    this.flowersSub?.unsubscribe();
  }
}
