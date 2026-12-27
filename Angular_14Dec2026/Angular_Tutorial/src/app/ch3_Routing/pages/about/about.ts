import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { TextStyle } from '../../../text-style';

@Component({
  // imports: [CommonModule, TextStyle],
  imports : [TextStyle],  // Modern Control Flow not required CommonModule. It is required for only Structural Directives
  selector: 'app-about',
  styleUrl: './about.css',
  templateUrl: './about.html',
})
export class About {
    isActive = false;		// ngclass - attribute directive
	textColor = 'blue';		// ngstyle - attribute directive

	isLoggedIn = true;		// *ngIf   - structural directive
  role = "admin";
	users = ['Senthil', 'Guna', 'Velu', 'Thambi'];	//
	status = 'active';
}
