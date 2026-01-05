abstract class Department {
  static fiscalYear = 2022;
  protected employees: string[] = [];

  static createEmployee(name: string) {
    return { name: name };
  }

  constructor(protected readonly id: string, public name: string) {}

  abstract describe(this: Department): void;

  addEmployee(employee: string) {
    this.employees.push(employee);
  }

  printEmployeeInformation() {
    console.log(this.employees);
  }
}

const employee1 = Department.createEmployee("Max");
console.log(employee1);
console.log(Department.fiscalYear);

class ITDepartment extends Department {
  constructor(id: string, private admins: string[]) {
    super(id, "IT");
  }

  describe() {
    return `IT 部門 - ID: ${this.id}`;
  }

  printAdmins() {
    console.log(this.admins);
  }
}
const it = new ITDepartment("d1", ["Keisuke"]);
console.log(it.describe());

class AccountingDepartment extends Department {
  private lastReport: string;
  private static instance: AccountingDepartment;

  get mostRecentReport() {
    if (this.lastReport) {
      return this.lastReport;
    }
    throw new Error("レポートが見つかりません");
  }

  set mostRecentReport(value: string) {
    if (!value) {
      throw new Error("正しい値を設定してください。");
    }
    this.addReport(value);
  }

  private constructor(id: string, private reports: string[]) {
    super(id, "Accounting");
    this.lastReport = reports[0];
  }

  static getInstance() {
    if (AccountingDepartment.instance) {
      return AccountingDepartment.instance;
    } else {
      AccountingDepartment.instance = new AccountingDepartment("d2", []);
      return AccountingDepartment.instance;
    }
  }

  describe() {
    console.log(`会計部門 - ID: ${this.id}`);
  }

  addReport(text: string) {
    this.reports.push(text);
    this.lastReport = text;
  }

  printReports() {
    console.log(this.reports);
  }

  addEmployee(name: string) {
    if (name === "Max") {
      return;
    }
    this.employees.push(name);
  }
}

const accounting = AccountingDepartment.getInstance();
accounting.mostRecentReport = "通期会計レポート";
accounting.addReport("Something");
console.log(accounting.mostRecentReport);
accounting.printReports();
accounting.addEmployee("Max");
accounting.addEmployee("Marry");
accounting.printEmployeeInformation();
accounting.describe();

const accounting_2 = AccountingDepartment.getInstance();
accounting_2.printEmployeeInformation();
