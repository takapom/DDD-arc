// 申請ユースケース
import { ExpenseReportRepository } from "../../domain/expense-report/ExpenseReportRepository";
import { EmployeeId, ExpenseReportId } from "../../domain/expense-report/ids";
import { DomainEvent } from "../../domain/expense-report/events";

export interface Clock {
  now(): Date;
}

export interface DomainEventPublisher {
  publishAll(events: DomainEvent[]): Promise<void>;
}

export type SubmitExpenseReportCommand = {
  expenseReportId: string;
  requesterEmployeeId: string;
};

export class SubmitExpenseReportUseCase {
  constructor(
    private readonly repository: ExpenseReportRepository,
    private readonly clock: Clock,
    private readonly eventPublisher: DomainEventPublisher,
  ) {}

  async execute(command: SubmitExpenseReportCommand): Promise<void> {
    const reportId = ExpenseReportId.of(command.expenseReportId);
    const requesterEmployeeId = EmployeeId.of(command.requesterEmployeeId);

    const report = await this.repository.findById(reportId);

    if (!report) {
      throw new Error("経費申請が見つかりません");
    }

    if (!report.isOwnedBy(requesterEmployeeId)) {
      throw new Error("他人の経費申請は申請できません");
    }

    report.submit(this.clock.now());

    await this.repository.save(report);

    await this.eventPublisher.publishAll(report.pullDomainEvents());
  }
}