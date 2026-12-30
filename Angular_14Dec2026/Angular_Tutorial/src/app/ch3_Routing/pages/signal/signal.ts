import { Component, computed, signal } from '@angular/core';

@Component({
	imports: [],
	selector: 'app-signal',
	styleUrl: './signal.css',
	templateUrl: './signal.html',
})
export class Signal {
	// Writable Signal
	count = signal(0);


	// increament and decrement method  signal based on the current signal count = signal(0);

	increment() {
		this.count.update(value => value + 1);
	}

	decrement() {
		this.count.update(value => value - 1);
	}

	// reset() {
	// 	this.count.set(0);
	// }
	 
	// Computed Signal starting : 
	price = signal(100);
	quantity = signal(2);
	isDiscountApplied = signal(true);

	total = computed(() => {
		if(this.isDiscountApplied()) {
			console.log('Calculating total....');
			return this.price() * this.quantity() * 0.9;
		}
		return this.price() * this.quantity();
	});
	

	reset() {
		// this.count.set(0);
		this.price.set(200);
		// this.quantity.set(3);
	}

	/* Computed sigmal method is read-only we can't use the .set() to directly change the value */
}
