import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Product } from '../../services/product';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-list-products',
  imports: [RouterLink, CommonModule],
  template: `
    <div class="flex justify-between items-center">
      <h1 class="text-3xl font-semibold tracking-tight text-balance text-black sm:text-7xl">
        List Products
      </h1>
      <a
        routerLink="/products/add"
        class="rounded-md bg-indigo-500 px-3.5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
      >
        Add Product
      </a>
    </div>

    <div class="grid grid-cols-4 gap-4 mt-8">
      <!-- Card UI Begins-->
      @if (products$ | async; as products) {
        @for (product of products; track product?._id) {
          <div class="border rounded-lg p-4 shadow-sm">
            <h2 class="text-xl font-semibold">{{ product?.name }}</h2>
            <p class="text-gray-600">Price: $ {{ product?.price }}</p>
            <p class="text-gray-600">Category: {{ product?.category }}</p>
            <p class="text-gray-500 mt-2">{{ product?.description }}</p>
            <a
              [routerLink]="['/products', product?._id]"
              class="mt-4 inline-block text-indigo-600 hover:text-indigo-800"
            >
              View Details
            </a>
          </div>
        } @empty {
          <p>There are no items.</p>
        }
      } @else {
        <p class="col-span-full text-center text-gray-500 py-8">Loading products...</p>
      }

      <!-- Card UI Ends -->
    </div>
  `,
  styles: ``,
})
export class ListProducts implements OnInit {
  products$!: Observable<any[]>;

  // 1. Connect to the service using dependency injection
  constructor(private productService: Product) {
    console.log("1. Inside Component's Constructor");
  }

  ngOnInit(): void {
    console.log('2. Component is Initialized');
    // 2. send a request to the service
    this.products$ = this.productService.getProducts() as Observable<any[]>;
  }
}
