DIRECTIVES : 
    A directive is a class in Angular that allows us to add custom behavior to elements or change their appearance and
    structure in the DOM.In simple words, directive tells angular how an element should behave or how it should be
    displayed. 

ANGULAR DIRECTIVE CATEGORIES : 
    1. COMPONENT DIRECTIVES : 
        Compoent directive defines reusable UI with their own template with using the @ decorator.

        Component is a special type of directive that comes with its own HTML template and view. 

        @Component({
            selector : '',
            imports : [],
            templateUrl : '',
            styleUrl : ''
        })

        Every component is s type of directive but unlike other directives a component has its own html template and 
        control its own view.
    
    2. ATTRIBUTE DIRECTIVES : 
        It changes the attribute or behaviour of an existing element, component, or other directives such as 
        ngclass, ngstyle and ngmodel.

        They don't create or remove elements from the DOM. Instead they work with elements that already exists.

    3. STRUCTURAL DIRECTIVES : 
        It changes the DOM structure such as adding, removing and repeating elements such as *ngIf, *ngFor, *ngSwitch

