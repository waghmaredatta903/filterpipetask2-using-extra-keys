import { Pipe, PipeTransform } from '@angular/core';
import { Iproduct } from './models/productinterface';

@Pipe({
  name: 'filter'
})
export class FilterPipe implements PipeTransform {

  transform(value: Iproduct[], searchProduct: string, searchCategory: string) {
    if(!searchProduct && !searchCategory){
      return value
    }
    if(searchProduct && !searchCategory){
      console.log('hello')
      let searchFilterArr : Iproduct[] = value.filter(p => p.name.toLowerCase().includes(searchProduct.toLowerCase()))
      return searchFilterArr

    }
    if(!searchProduct && searchCategory){
      let catFilter : Iproduct[] = value.filter(p => p.category.toLowerCase()=== searchCategory.toLowerCase())
      return catFilter
    }
    else{
      value = value.filter(p => p.name.toLowerCase().includes(searchProduct.toLowerCase()) && p.category.toLowerCase()=== searchCategory.toLowerCase())
      return value;
    }
    
  }

}
