/* 

    Routing is used in every websites. 
    What is Routing ? 
        If you are in youtube each time you click buttons like playlist, videos, home, then you see the URL 
        changes everytime. But the entire website will not reload only the content gets reload. This is possible
        because of routing. Routing allows us to move from one page to another page without refreshing the 
        browser.
        
        Angular simply replaces the current component with another component and this makes the application much
        faster and provides smooth experience.

        With Angular Router only the page requested by the user is displayed. 
        
        Creating component : ng generate component pages/home

        Then open app.routes.ts files because this contains all the routes for the application. 
        Inside this two property will come
            1. PATH         - Represents the URL
            2. COMPONENT    - Tells Angular which component should be displayed.

        {
            path : '',
            component :    
        }
        
        Empty string which means keeping this route empty ad this route is mactched when the user opens the 
        application without adding any part to the URL sucj as localhost:4200/

        WHY SHOULD we use routerlink instead of href ? 
            Because, if you use href when you click the particular href link it reloads the entire application.
            If you use the routerlink it loads the particular component of the page not the entire application.
            
*/