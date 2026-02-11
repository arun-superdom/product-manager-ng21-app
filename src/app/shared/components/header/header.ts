import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header', // must
  imports: [RouterLink],
  templateUrl: './header.html', // html
  styleUrl: './header.css', // css (optional)
})
export class Header {}
