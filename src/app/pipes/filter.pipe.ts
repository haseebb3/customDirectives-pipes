import { Pipe, PipeTransform } from '@angular/core';
import { Iproduct } from '../model/product.model';
import { strict } from 'assert';

@Pipe({
  name: 'filter'
})
export class FilterPipe implements PipeTransform {

  transform(value: Iproduct[], categoryValue : string = "", searchValue : string = "")  : Iproduct[] {
    let filteredProducts : Iproduct[]  = value

    if(!categoryValue){
      filteredProducts = value.filter(prod => prod.name.toLocaleLowerCase().includes(searchValue.toLocaleLowerCase()));
     }

   
    if(categoryValue !== ''){
       filteredProducts = value.filter(ele => ele.category.toLocaleLowerCase().includes(categoryValue.toLocaleLowerCase()));
    }
   
    if(searchValue != ''){
      filteredProducts = filteredProducts.filter(ele => ele.name.toLocaleLowerCase().includes(searchValue.toLocaleLowerCase()));
    }

  

    return filteredProducts;
  }

}
