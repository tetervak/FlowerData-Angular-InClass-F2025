import { Component } from '@angular/core';
import {FlowerData} from '../flower-data';
import {ActivatedRoute} from '@angular/router';
import {Flower} from '../json-structure';

@Component({
  selector: 'app-flower-details',
  imports: [],
  templateUrl: './flower-details.html',
  styleUrl: './flower-details.css',
})
export class FlowerDetails {

  flower: Flower | undefined;

  constructor(flowerData: FlowerData, activatedRoute: ActivatedRoute) {
    let flowerId: string | null = activatedRoute.snapshot.paramMap.get('id');
    if (flowerId != null) {
      flowerData.getFlowerById(flowerId).subscribe(
        flower => {this.flower = flower}
      )
    }
  }
}
