import { Component } from '@angular/core';
import {FlowerData} from '../flower-data';
import {AsyncPipe} from '@angular/common';
import {Observable} from 'rxjs';
import {Flower} from '../json-structure';


@Component({
  selector: 'app-catalog',
  imports: [
    AsyncPipe
  ],
  templateUrl: './flower-list.html',
  styleUrl: './flower-list.css',
})
export class FlowerList {

  flowers: Observable<Flower[]>;

  constructor(public flowerData: FlowerData) {
    this.flowers = flowerData.getFlowerList();
  }
}
