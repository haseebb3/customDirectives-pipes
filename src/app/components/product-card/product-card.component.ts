import { Component, Input, OnInit } from '@angular/core';
import { Iproduct } from 'src/app/model/product.model';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.scss']
})
export class ProductCardComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

  @Input() product !: Iproduct;

}
