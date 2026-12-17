import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-products',
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products {
	// 	Passing the route parameter using navigate()
// 	private router = inject(Router);
// Mobile: any;
// 	viewDetails(prod_id : number) {
// 		this.router.navigate(['/ch3_Routing/pages/product-details', prod_id]);
// 		// console.log('Route Parameter with navigation() as programmatic navigation : ' + prod_id);
// 	}

	//  Reqding query parameter using routerlink
	// private activatedRoute = inject(ActivatedRoute);
	// ngOnInit(): void {  	
	// 	this.activatedRoute.queryParamMap.subscribe(params => {
	// 		const category = params.get('category');
	// 		const sort = params.get('sort');
	// 		console.log(category);
	// 		console.log(sort);
	// 	})
	// }

	// 	Passing the Query parameter using navigate()
	private router = inject(Router);
	viewDetails(category : string) {
		this.router.navigate(['/ch3_Routing/pages/products'], 
			{
				queryParams : 
					{ 
						category : category
					}	
			}
		);
		console.log(category);
	}
}
