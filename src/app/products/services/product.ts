import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Product {
  constructor(private http: HttpClient) {
    console.log('Inside Service');
  }

  // 1. get the request from the component
  getProducts() {
    console.log('3. Inside Service');
    // 2. send a request to the backend API
    // 2.1. What's the API endpoint? --- http://localhost:3000/api/v1/products
    // 2.2. What's the HTTP method? --- GET
    // 2.3. Do we need to send any data? --- No
    // 2.4  What's the REST API Client? --- HttpClient
    return this.http.get('http://localhost:3000/api/v1/products');
    // 3. get the response from the backend API
    // 4. send the response back to the component
  }

  addProduct(productData: any) {
    console.log('Adding product: ', productData);
    return this.http.post('http://localhost:3000/api/v1/products', productData);
  }

  getProductById(productId: string) {
    console.log(productId);
    return this.http.get('http://localhost:3000/api/v1/products/' + productId);
  }
}
