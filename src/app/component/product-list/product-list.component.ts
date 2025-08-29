import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductFormComponent } from '../product-form/product-form.component';
import { Product } from '../product/product.model';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, FormsModule, ProductFormComponent],
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent {

  products: Product[] = [
    { name: 'Manzana', price: 3.5, category: 'Fruta', description: 'Manzana roja fresca', image: 'https://upload.wikimedia.org/wikipedia/commons/1/15/Red_Apple.jpg' },
    { name: 'Plátano', price: 2.0, category: 'Fruta', description: 'Plátano amarillo maduro', image: 'https://upload.wikimedia.org/wikipedia/commons/8/8a/Banana-Single.jpg' },
    { name: 'Pera', price: 4.0, category: 'Fruta', description: 'Pera jugosa verde', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRguxl-UsyxTA5RoygS5nszPIDRrPGKZamnXw&s' }
  ];

  searchTerm: string = '';

  addProduct(product: Product) {
    this.products.push(product);
  }

  removeProduct(index: number) {
    this.products.splice(index, 1);
  }

  // Filtrar productos según el término de búsqueda
  get filteredProducts(): Product[] {
    if (!this.searchTerm.trim()) return this.products;
    return this.products.filter(p =>
      p.name.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }
}
