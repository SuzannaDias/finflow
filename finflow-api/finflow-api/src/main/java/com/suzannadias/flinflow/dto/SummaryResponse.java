package com.suzannadias.flinflow.dto;

import java.math.BigDecimal;
import java.util.Map;

public class SummaryResponse {

private BigDecimal income;
private BigDecimal expense;
private BigDecimal balance;
private Map<String, BigDecimal> expenseByCategory;

public SummaryResponse(BigDecimal income, BigDecimal expense,
BigDecimal balance, Map<String, BigDecimal> expenseByCategory) {
this.income = income;
this.expense = expense;
this.balance = balance;
this.expenseByCategory = expenseByCategory;
}

public BigDecimal getIncome() { return income; }
public BigDecimal getExpense() { return expense; }
public BigDecimal getBalance() { return balance; }
public Map<String, BigDecimal> getExpenseByCategory() { return expenseByCategory; }
}