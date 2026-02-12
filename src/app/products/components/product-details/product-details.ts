import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Product } from '../../services/product';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-details',
  imports: [RouterLink, CommonModule],
  template: `
    <div class="max-w-2xl mx-auto mt-8">
      <div class="mb-4">
        <a
          routerLink="/products"
          class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-indigo-600 bg-indigo-100 hover:bg-indigo-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          ← Back to Products
        </a>
      </div>

      <div class="bg-white shadow overflow-hidden sm:rounded-lg">
        <div class="px-4 py-5 sm:px-6">
          <h3 class="text-lg leading-6 font-medium text-gray-900">Product Details</h3>
          <p class="mt-1 max-w-2xl text-sm text-gray-500">
            Detailed information about the product.
          </p>
        </div>

        @if (product$ | async; as product) {
          <div class="border-t border-gray-200">
            <dl>
              <div class="bg-gray-50 px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                <dt class="text-sm font-medium text-gray-500">Name</dt>
                <dd class="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                  {{ product.name }}
                </dd>
              </div>
              <div class="bg-white px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                <dt class="text-sm font-medium text-gray-500">Description</dt>
                <dd class="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                  {{ product.description }}
                </dd>
              </div>
              <div class="bg-gray-50 px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                <dt class="text-sm font-medium text-gray-500">Category</dt>
                <dd class="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                  {{ product.category }}
                </dd>
              </div>
              <div class="bg-white px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                <dt class="text-sm font-medium text-gray-500">Price</dt>
                <dd class="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                  Rs. {{ product.price }}
                </dd>
              </div>
            </dl>
          </div>
        }
      </div>
    </div>
  `,
  styles: ``,
})
export class ProductDetails implements OnInit {
  product$!: Observable<any>;
  // reading url param
  productId!: string;

  constructor(
    private productService: Product,
    private route: ActivatedRoute,
  ) {
    console.log('Inside ProductDetails Component');
    this.productId = this.route.snapshot.paramMap.get('id') as string;
  }

  ngOnInit(): void {
    // Initialization logic here
    this.product$ = this.productService.getProductById(this.productId) as Observable<any>;

    console.log(this.product$);
  }
}
