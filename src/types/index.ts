export type Product={id:string;name:string;slug:string;category:string;description:string;price:number;originalPrice:number;rating:number;stock:number;images:string[];tags:string[];featured?:boolean;discount:number;specs:Record<string,string>};
export type CartItem={product:Product;quantity:number};
export type OrderStatus='Pending Payment'|'Paid'|'Processing'|'Sent to CJ'|'Fulfilled'|'Shipped'|'Delivered'|'Cancelled'|'Refunded';
