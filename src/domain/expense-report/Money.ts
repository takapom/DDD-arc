//お金の概念

export class Money {
   private constructor(
     public readonly amount: number,
     public readonly currency: "JPY",
   ) {}
 
   static jpy(amount: number): Money {
     if (!Number.isInteger(amount)) {
       throw new Error("金額は整数である必要があります");
     }
 
     if (amount < 0) {
       throw new Error("金額は0円以上である必要があります");
     }
 
     return new Money(amount, "JPY");
   }
 
   add(other: Money): Money {
     if (this.currency !== other.currency) {
       throw new Error("異なる通貨は加算できません");
     }
 
     return Money.jpy(this.amount + other.amount);
   }
 
   isGreaterThan(other: Money): boolean {
     if (this.currency !== other.currency) {
       throw new Error("異なる通貨は比較できません");
     }
 
     return this.amount > other.amount;
   }
 }