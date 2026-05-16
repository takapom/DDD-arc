// 明細追加ユースケース

import { ExpenseReportRepository } from "../../domain/expense-report/ExpenseReportRepository";
import {
  EmployeeId,
  ExpenseItemId,
  ExpenseReportId,
} from "../../domain/expense-report/ids";
import { Money } from "../../domain/expense-report/Money";
import { ExpenseCategory } from "../../domain/expense-report/ExpenseItem";

export interface IdGenerator {
  generate(): string;
}

export type AddExpenseItemCommand = {
  expenseReportId: string;
  requesterEmployeeId: string;
  category: ExpenseCategory;
  description: string;
  amountJpy: number;
  occurredAt: Date;
};

export class AddExpenseItemUseCase {
  constructor(
    private readonly repository: ExpenseReportRepository,
    private readonly idGenerator: IdGenerator,
  ) {}

  async execute(command: AddExpenseItemCommand): Promise<void> {
    const reportId = ExpenseReportId.of(command.expenseReportId);
    const requesterEmployeeId = EmployeeId.of(command.requesterEmployeeId);

    const report = await this.repository.findById(reportId);

    if (!report) {
      throw new Error("経費申請が見つかりません");
    }

    if (!report.isOwnedBy(requesterEmployeeId)) {
      throw new Error("他人の経費申請は変更できません");
    }

    report.addItem({
      id: ExpenseItemId.of(this.idGenerator.generate()),
      category: command.category,
      description: command.description,
      amount: Money.jpy(command.amountJpy),
      occurredAt: command.occurredAt,
    });

    await this.repository.save(report);
  }
}