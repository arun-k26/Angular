import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';		// ngModel
@Component({

	selector: 'app-ch2-data-binding',
	imports: [FormsModule],		// ngModel
	styleUrl: './ch2-data-binding.css',
	templateUrl: './ch2-data-binding.html',
})

export class Ch2DataBinding {
	// For interpolation data binding to show this value in UI
	name: string = "Arunachalam Learning Angular and going to wed Divya after switching the job";


	// 2. Property Binding
	topic: string = "4 types of Binding in Angular";
	image: string = "https://static.vecteezy.com/system/resources/previews/065/493/574/non_2x/cute-house-cartoon-house-character-free-vector.jpg";

	// 3. Event Binding
	onSubmitClick() {
		alert("Divya Weds Me");
	}

	onCountryChange() {
		alert("Data Changed Successfully");
	}
}
