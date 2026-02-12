import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Product } from '../../services/product';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-add-product',
  imports: [RouterLink, ReactiveFormsModule],
  template: `
    <div class="max-w-md mx-auto mt-8">
      <div class="mb-4">
        <a
          routerLink="/products"
          class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-indigo-600 bg-indigo-100 hover:bg-indigo-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          ← Back to Products
        </a>
      </div>
      <h1 class="text-2xl font-bold mb-4">Add Product</h1>

      <form class="space-y-4" [formGroup]="addProductForm" (ngSubmit)="handleAddProduct()">
        <div>
          <label for="name" class="block text-sm font-medium text-gray-700">Name</label>
          <input
            id="name"
            formControlName="name"
            type="text"
            class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
          />
          @if (addProductForm.get('name')?.invalid && addProductForm.get('name')?.touched) {
            <div class="text-red-600 text-sm mt-1">Name is required.</div>
          }
        </div>

        <div>
          <label for="description" class="block text-sm font-medium text-gray-700"
            >Description</label
          >
          <textarea
            id="description"
            rows="3"
            formControlName="description"
            class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
          ></textarea>
          @if (
            addProductForm.get('description')?.invalid && addProductForm.get('description')?.touched
          ) {
            <div class="text-red-600 text-sm mt-1">Description is required.</div>
          }
        </div>

        <div>
          <label for="category" class="block text-sm font-medium text-gray-700">Category</label>
          <input
            id="category"
            formControlName="category"
            type="text"
            class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
          />
          @if (addProductForm.get('category')?.invalid && addProductForm.get('category')?.touched) {
            <div class="text-red-600 text-sm mt-1">Category is required.</div>
          }
        </div>

        <div>
          <label for="price" class="block text-sm font-medium text-gray-700">Price</label>
          <input
            id="price"
            formControlName="price"
            type="number"
            class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
          />
          @if (addProductForm.get('price')?.invalid && addProductForm.get('price')?.touched) {
            <div class="text-red-600 text-sm mt-1">
              @if (addProductForm.get('price')?.errors?.['required']) {
                <span>Price is required.</span>
              }
              @if (addProductForm.get('price')?.errors?.['min']) {
                <span>Price must be greater than 0.</span>
              }
            </div>
          }
        </div>

        <button
          type="submit"
          [disabled]="addProductForm.invalid"
          class="w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50"
        >
          Add Product
        </button>

        @if (isSaved) {
          <div class="mt-4 text-green-600 text-center">Product added successfully!</div>
        }
      </form>
    </div>
  `,
  styles: ``,
})
export class AddProduct {
  addProductForm!: FormGroup;
  isSaved = false;

  constructor(
    private fb: FormBuilder,
    private productService: Product,
  ) {
    // let's initialize the form group with validators (form tag equivalent)
    this.addProductForm = this.fb.group({
      name: ['', Validators.required], // form field equivalents to input tags
      description: ['', Validators.required],
      category: ['', Validators.required],
      price: ['', [Validators.required, Validators.min(0.01)]],
    });
  }

  handleAddProduct() {
    console.log(this.addProductForm.value);
    const status = this.productService
      .addProduct(this.addProductForm.value)
      .subscribe((response: any) => {
        console.log('Product added successfully', response);
        // Optionally, reset the form after successful submission
        this.addProductForm.reset();
        this.isSaved = true;
      });
  }
}
