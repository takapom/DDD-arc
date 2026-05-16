// 集約のリポジトリ
// 集約はリポジトリ単位にすること

import { ExpenseReport } from "./ExpenseReport";
import { ExpenseReportId } from "./ids";

export interface ExpenseReportRepository {
  findById(id: ExpenseReportId): Promise<ExpenseReport | null>;
  save(report: ExpenseReport): Promise<void>;
}