// src/domain/expense-report/ids.ts

export class ExpenseReportId {
   private constructor(public readonly value: string) {}
 
   static of(value: string): ExpenseReportId {
     if (!value) {
       throw new Error("ExpenseReportId は必須です");
     }
 
     return new ExpenseReportId(value);
   }
 }
 
 export class ExpenseItemId {
   private constructor(public readonly value: string) {}
 
   static of(value: string): ExpenseItemId {
     if (!value) {
       throw new Error("ExpenseItemId は必須です");
     }
 
     return new ExpenseItemId(value);
   }
 }
 
 export class EmployeeId {
   private constructor(public readonly value: string) {}
 
   static of(value: string): EmployeeId {
     if (!value) {
       throw new Error("EmployeeId は必須です");
     }
 
     return new EmployeeId(value);
   }
 }