//ドメインイベント

import { ExpenseReportId, EmployeeId } from "./ids";
import { Money } from "./Money";

export interface DomainEvent {
  eventName: string;
  occurredAt: Date;
}

export class ExpenseReportSubmitted implements DomainEvent {
  public readonly eventName = "ExpenseReportSubmitted";

  constructor(
    public readonly expenseReportId: ExpenseReportId,
    public readonly employeeId: EmployeeId,
    public readonly totalAmount: Money,
    public readonly occurredAt: Date,
  ) {}
}