import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-product-details',
  styleUrl: './product-details.css',
  templateUrl: './product-details.html',
})
export class ProductDetails implements OnInit {

	// Reading Route Parameters using routerlink
	private activatedRoute = inject(ActivatedRoute);
	ngOnInit(): void {
		this.activatedRoute.paramMap.subscribe(params => {
			const id = params.get('prod_id');
			// console.log('id : ' + id);
			// API call we can able to initiate now with id. and fetch the details of the selected node.
		})
	}
}
