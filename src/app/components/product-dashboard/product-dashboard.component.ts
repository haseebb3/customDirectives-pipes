import { Component, OnInit, ViewChild } from '@angular/core';
import { Iproduct } from 'src/app/model/product.model';
import { ProductServiceService } from 'src/app/services/product-service.service';
import { FilterPipe } from 'src/app/pipes/filter.pipe';

@Component({
  selector: 'app-product-dashboard',
  templateUrl: './product-dashboard.component.html',
  styleUrls: ['./product-dashboard.component.scss']
})
export class ProductDashboardComponent implements OnInit {

  constructor(
    private _product : ProductServiceService
  ) { }

  ngOnInit(): void {
    this.getAllProducts()
  }

  getAll !: Iproduct[]
  getAllProducts() {
    this.getAll = this._product.getProducts();
  }

  categoryValue : string = "";
  searchValue : string = "";

  onCategoryChange(event : Event) {
    let catValue = (event.target as HTMLSelectElement).value;
    this.categoryValue = catValue;
  }  

  onProductSearch(event  : Event){
    let searchValue : string = (event.target as HTMLInputElement).value;
    this.searchValue = searchValue;
    console.log(this.categoryValue, typeof this.categoryValue);
    
    console.log(searchValue);
    
  }
}
