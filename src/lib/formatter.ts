export function formatPrice(price:number){
return new Intl.NumberFormat("em-US",{
    currency:"EGP",
    style:'currency',
}).format(price);
}