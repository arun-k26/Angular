import { Component } from '@angular/core';
import { ViewChild, ElementRef } from '@angular/core';	// To access an element inside our typescript. 
import { Profile } from '../dashboard/profile/profile';
import { TextStyle } from '../../../text-style';
@Component({
  imports: [Profile, TextStyle],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
updateProfile() {
throw new Error('Method not implemented.');
}

	// count : WritableSignal<number> = signal(0);

	// count = signal(0);
	// name = signal('abc');
	// isLoggedIn = signal(true);

	// items = signal<string[]>([]);

	// user = signal({
	// 	name : 'John',
	// 	age : 40
	// });
	
    title = "Home Component";
	price = 500;
	quantity = 2;

	getMessage() {
		return "Example of Template Expression";
	}

	// showMessage(event : Event) {
	// 	console.log(event.target);
	// }

	showMessage(name : String) {
		console.log(name);
	}

	getValue(event : Event) {
		const value = (event.target as HTMLInputElement).value;
		/* 
			const value = (event.target as HTMLInputElement).value;
			this above line gets the value from the element that triggered the event. 
			event.target 			-> identifies the element that triggered the event
			as HTMLInputElement		-> tell typescript to treat it as an input element
			.value					-> gets the values of the input
		*/
		console.log(value);
		
	}

	keyPressed(event : KeyboardEvent) {
		console.log(event.key);
	}

	search() {
		console.log("inside search")
	}

	showName(value : String) {
		console.log(value);
	}

	@ViewChild('email') email! : ElementRef;
	focusInput() {
		this.email.nativeElement.focus();
	}
}
