Introduction to Signals:

WHAT IS SIGNALS ?
    Signals are the important part of how modern angular manages data and update UI. THis becomes even more 
    relevant because ONPUSH is now a default change detection stratergy. This allows angular to track which data 
    a component depends on and updates the UI automaically whenever the data achanges. 

    count = 0;
    This is just a normal variable that stores a value zero. But now imagine that this value is a part of our 
    application states and different parts of our UI depends on this value. 
    So in this case we want to know when this particular piece of state changes and where that value is being used.

    AND THIS IS WHERE SIGNAL BECOMES USEFUL. A signal is a reactive value that Angular can track. You can think
    signal is reactive container around a value. Instead of storing a value, signal can tells angular that 
    the value is reactive. So that angular can track where it is used and update the UI when the value changes.

WHY DO WE NEED SIGNALS ? 
    Signals provide reactive state management and they gives us a way to represent application state as reactive values.
    
    Angular can track changes to these values and understand where a particular signal is being used.

    When the signal changes, Angular can automatically  update the relevant parts of the UI that depends on it.

    More precise and efficient way to handle reactivity.

    Modern approach to state management in Angular.

HOW TO CREATE A SIGNAL ? 
    Angular provides a function called signal()

    We can create SIGNALS in two forms.
        1. Writable Signal
        2. Computed Signal

    1. Explicit Syntax of Writable Signal : 
        count : WritableSignal <number> = signal(0);

        count = signal(0);
        In this count is WritableSignal angular implicitly knows this is an Writable Signal containing a number.
        0 is the initial value.

        count = signal(0);
        name = signal('abc');
        isLoggedIn = signal(true);

        items = signal<string[]>([]);

        user = signal({
            name : 'John',
            age : 40
        });

HOW TO READ THE SIGNAL's VALUE IN A COMPONENT : 

    count = signal(0);  This is how we can create a signal variable.

    console.log(this.count());  This is how we can call the current signal variable value in typescript file.

    <h2>{{count()}}</h2>    This is how we can use the signal variable value in angular template.


Writable signal provides an API to update its value directly and we create it using a signal function by passing its
initial value.

Computed Signal is a read only signal whose value is derived automatically from one or more signals and we created
using computed()


HOW DO WE CHANGE OR UPDATE THE VALUE OF AN SIGNAL : 
    Angular provides two methods for this : 1. set()    2. update()

    set() : 
        We can update a signal value by creating a method.
        FOR EXAMPLE : 
            setCount() { 
                this.count.signal(100);
            }

    update() : 
        We use this method when the new value is depends on the current value of the signal.
        What if automatically updates the value increasing or as per business logic.
        FOR EXAMPLE : 
            setCount() { 
                // this.count.signal(100);
                this.count.update(value => value + 1);  // value represents the current value of the signal
            }


COMPUTED SIGNAL : 
    FOR EXAMPLE : 
        In a shopping cart application, we may need to calculate a total price from the product price and quantity.
        This is where we are using the computed signal. Next, we may want to perform an action when the state changes
        such as saving the data to the local storage. and this is where we use effect(). 

        And if we want other parts of the application to read the state without modifying it, we can use as read-only.
        So in this case advanced signal API's become useful.

So we will see about computed(), effect(), asReadonly() and use the writablesignal to create values derived from
the other signals.

    <p>Total : {{price() * quantity()}}</p>

    if we need this same caluction in multiple places use the computed signal.

    // Computed Signal starting : 
	price = signal(100);
	quantity = signal(2);

	total = computed(() => this.price() * this.quantity());

	reset() {
		// this.count.set(0);
		this.price.set(200);
		this.quantity.set(3);
	}

    Computed Signals are lazily evaluated and memorized. This means angular calculates the computed signal only when 
    we read it and then catches the result.