import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Product } from '../product/product.model';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.css']
})
export class ProductFormComponent {

  @Output() productAdded = new EventEmitter<Product>();

  name: string = '';
  price: number | null = null;
  image: string = '';
  category: string = '';
  description: string = '';

  errors: { [key: string]: string } = {};

  get hasErrors(): boolean {
    return Object.keys(this.errors).length > 0;
  }

  submit() {
    this.errors = {};

    if (!this.name.trim()) this.errors['name'] = 'El nombre es obligatorio';
    if (this.price === null || this.price <= 0) this.errors['price'] = 'El precio debe ser mayor que 0';
    if (!this.category.trim()) this.errors['category'] = 'La categoría es obligatoria';
    if (this.image && !this.isValidUrl(this.image)) this.errors['image'] = 'La URL de la imagen no es válida';

    if (this.hasErrors) return;

    const newProduct: Product = {
      name: this.name,
      price: this.price!,
      image: this.image,
      category: this.category,
      description: this.description
    };

    this.productAdded.emit(newProduct);
    this.resetForm();
  }

  resetForm() {
    this.name = '';
    this.price = null;
    this.image = '';
    this.category = '';
    this.description = '';
    this.errors = {};
  }

  isValidUrl(url: string): boolean {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  }
}
