// src/presentation/ExpenseReportController.ts

import {
   AddExpenseItemUseCase,
 } from "../application/expense-report/AddExpenseItemUseCase";
 import {
   SubmitExpenseReportUseCase,
 } from "../application/expense-report/SubmitExpenseReportUseCase";
 
 export class ExpenseReportController {
   constructor(
     private readonly addExpenseItemUseCase: AddExpenseItemUseCase,
     private readonly submitExpenseReportUseCase: SubmitExpenseReportUseCase,
   ) {}
 
   async addItem(req: any, res: any): Promise<void> {
     await this.addExpenseItemUseCase.execute({
       expenseReportId: req.params.expenseReportId,
       requesterEmployeeId: req.user.employeeId,
       category: req.body.category,
       description: req.body.description,
       amountJpy: req.body.amountJpy,
       occurredAt: new Date(req.body.occurredAt),
     });
 
     res.status(204).send();
   }
 
   async submit(req: any, res: any): Promise<void> {
     await this.submitExpenseReportUseCase.execute({
       expenseReportId: req.params.expenseReportId,
       requesterEmployeeId: req.user.employeeId,
     });
 
     res.status(204).send();
   }
 }