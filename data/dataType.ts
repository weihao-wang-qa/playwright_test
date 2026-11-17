export interface EmailTestData {
  email: string;
  expected: string;
}

export interface DropdownMenuData {
  fruit: string;
}

export interface SingleValueSliders {
  offectX: number;
  value: string;
}

export interface SingleDatePicker {
  dateNeedToSelect: string;
}

export interface RangeDatePicker {
  startDate: Date;
  endDate: Date;
}

export interface TableSearch {
  invoice: string;
  expectedCount: number;
}
