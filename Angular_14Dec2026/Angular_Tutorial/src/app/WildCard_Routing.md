Imagine the user manully enters a URL that doesnot exist in our application.

CORRECT : localhost:4200/pages/home     

WRONG   : localhost:4200/pages/dashboard

Now it should not show a blank page or something. But it should show the 404 page for the good practice.

IN app.routes.ts file :
    {
        path : '**',
        component : PageNotFound
    }

path : '**'     -> This ** is called wil-card route. 

    You should pace the wildcard route veru last in the app.route.ts file. Becuase Angular checks from the 
    top to bottom.