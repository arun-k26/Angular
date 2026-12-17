/* API call to validate USER. SO once the API call is sucessful and the credentials are verified, 
    the next step is to navigate the user to home Component */

/* 
    When we navigate the page using the typescript file instead of html link. This type of navigation is 
    called PROGRAMMATIC NAVIGATION.

    Angular Provide two methods of navigation : 1. navigate() 	2. navigateByUrl()
    1. navigate() 	- this method accepts the route as an array of route segments. 
        this.router.navigate(['/home']);

    2. navigateByUrl()	- this method accepts the route as a string.
        this.router.navigateByUrl('/home');
*/

In your_component_ts_file : 

import { Component, inject } from '@angular/core';

import { Router } from '@angular/router';

export class Login{
    private router = inject(Router);
    onClick() {
        this.router.navigate(['/ch3_Routing/pages/about']);
    }
}