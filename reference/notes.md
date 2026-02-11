How to create angular project?

- npm i -g @angular/cli
- ng new product-manager-ng-app

How to start the server?

- ng serve

# Building Blocks

- Components [TO LEARN]
- Directives
- Services [TO LEARN]
- Pipes
- Guards
- Interfaces
- Classes
- Interceptors
- Modules (not recommended)

## Component

- component is reusable block of code
- component is made up of HTML, CSS (Optional), TS

* By default ng app will be bootstrapped with App component

## ng cli commands

- # ng generate component header

## Menus

Home => localhost:4200/
Products => localhost:4200/products
About => localhost:4200/about

# SPA

1. page should not refresh
2. url should change [done]
3. history should be maintained w/o page refresh
4. header and footer component should not be loaded again and again
5. section in b/w header and footer should show contextual updates
6. active menu should be set [TODO]
7. page title should be changed [TODO]

## Project Structure

src/
app/
about/
concepts/
employees/
footer/
header/
home/

1. Feature-wise Project Structure
2. Building-Block wise Project Structure
   src/
   app/
   components/
   about/
   concepts/
   employees/
   footer/
   header/
   home/
   directives/
   services/
   pipes/
   guards/

3. Feature-wise and Building block wise Project Structure [RECOMMENDED]
   src/
   app/
   shared/
   components/
   header/
   footer/
   home/
   concepts/
   components/
   directives/
   services/
   employees/
   about/

====

Data Binding

Interpolation
TS => HTML {{}}

Property Binding
TS => HTML []

Event Binding
TS <== HTML. ()

Two Way Binding
TS <==> HTML. [(ngModel)]
Note: use it in form elements

=====
