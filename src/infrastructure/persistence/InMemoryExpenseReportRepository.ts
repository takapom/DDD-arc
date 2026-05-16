// インメモリーでの経費申請の保存

import { ExpenseReportRepository } from "../../domain/expense-report/ExpenseReportRepository";
import { ExpenseReport } from "../../domain/expense-report/ExpenseReport";
import { ExpenseReportId } from "../../domain/expense-report/ids";

export class InMemoryExpenseReportRepository
  implements ExpenseReportRepository
{
  private store = new Map<string, ExpenseReport>();

  async findById(id: ExpenseReportId): Promise<ExpenseReport | null> {
    return this.store.get(id.value) ?? null;
  }

  async save(report: ExpenseReport): Promise<void> {
    this.store.set(report.id.value, report);
  }
}