import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  template: `
    <div class="relative isolate px-6 pt-14 lg:px-8">
      <div class="mx-auto max-w-2xl py-16 sm:py-18 lg:py-20">
        <div class="text-center">
          <h1 class="text-3xl font-semibold tracking-tight text-balance text-black sm:text-7xl">
            Welcome to Product Manager App
          </h1>
          <p class="mt-8 text-lg font-medium text-pretty text-gray-700 sm:text-xl/8">
            Add product, edit product, delete product, and view product details with ease.
          </p>
          <div class="mt-4 flex items-center justify-center gap-x-6">
            <a
              routerLink="/products"
              class="rounded-md bg-indigo-500 px-3.5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
              >Browse Products</a
            >
            <a routerLink="/products/add" class="text-sm/6 font-semibold text-black"
              >Add Product <span aria-hidden="true">→</span></a
            >
          </div>
        </div>
      </div>
    </div>
  `,
  styles: ``,
})
export class Home {}
