HOW DOES THE PRODUCTDETAILS COMPONENT KNOW WHICH PRODUCT ID THE USER SELECTED ? 
    This is where ActivatedRouteService and paramMap comes into picture.

WHAT IS ACTIVATEDROUTE ? 
    ActivatedRoute provides information about the currently activated route associated with your component.
    SYNTAX : private activatedRoute = inject(ActivatedRoute);

WHAT IS OBSERVABLE ? 
    Observable is a source of data that can deliver values over time to its subscribers.
    SYNTAX : this.activatedRoute.paramMap

    It can provide the current route parameters and emit updated parameters when they change.

WHAT IS SUBSCRIBE() ? 
    Subscribe() means you are asking ana observable to deliver its value to you.
    SYNTAX : 
        this.activatedRoute.paramMap.subscribe(
            params => {
                const id = params.get('id');
                console.log(id);
            }
        );

    We are telling to Angular, gives me the current route parameter and whenever those parameters change, give me the updated values.
    Whenever you select a different product, the subscription revieves the updated ID.

What is ngOnInit() ? 
    ngOnInit() is an angular lifecycle hook that angular automatically calls once when a component instance is instantiated or initialized, after
    initialing its inputs.

    FOR EXAMPLE : 
        Before serving customers, the shopkeeper need to switch on the lights, arrange products and prepare the billing system.

    Similarly, when Angular intializes the component, we may need to fetch data, read URL parameters or establish subscriptions.
    You don't need to manually call ngOnInit() angular automatically calls it.


COMPONENT : User    ->  /products/101

ACTIVATEDROUTE      -> Provides the information about the currently activated route associated with the component.

PARAMMAP            -> Provides the route parameter from the URL through the observable.

OBSERVABLE          -> A data source that can emit values over time.

SUBSCRIBE()         -> Used to revieve the data emited by an Observable.

PARAMS.GET('id')    -> Retrives the value of the id parameter from the recieved route parameters.

ngOnInit()          -> A life cycle hook that Angular automatically calls once when a component instance is initialized.