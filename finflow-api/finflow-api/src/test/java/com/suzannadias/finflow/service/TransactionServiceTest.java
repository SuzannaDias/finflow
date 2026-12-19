package com.suzannadias.finflow.service;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.Mockito.when;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import com.suzannadias.finflow.exception.TransactionNotFoundException;
import com.suzannadias.finflow.model.Transaction;
import com.suzannadias.finflow.model.TransactionType;
import com.suzannadias.finflow.repository.TransactionRepository;

@ExtendWith(MockitoExtension.class)
class TransactionServiceTest {

    @Mock
    private TransactionRepository repository;

    @InjectMocks
    private TransactionService service;

    private Transaction criar(String valor, String categoria, TransactionType tipo) {
        Transaction t = new Transaction();
        t.setDescription("teste");
        t.setAmount(new BigDecimal(valor));
        t.setCategory(categoria);
        t.setType(tipo);
        t.setDate(LocalDate.of(2026, 11, 25));
        return t;
    }

    private void assertValor(String esperado, BigDecimal atual) {
        assertEquals(0, new BigDecimal(esperado).compareTo(atual),
                "Esperado " + esperado + " mas veio " + atual);
    }

    @Test
    void resumoSemTransacoesDeveVirZerado() {
        when(repository.findAll()).thenReturn(List.of());

        var resumo = service.summary();

        assertValor("0", resumo.getIncome());
        assertValor("0", resumo.getExpense());
        assertValor("0", resumo.getBalance());
        assertTrue(resumo.getExpenseByCategory().isEmpty());
    }

    @Test
    void resumoDeveCalcularReceitasDespesasESaldo() {
        when(repository.findAll()).thenReturn(List.of(
                criar("1000.00", "trabalho", TransactionType.INCOME),
                criar("150.50", "alimentacao", TransactionType.EXPENSE),
                criar("49.50", "lazer", TransactionType.EXPENSE)));

        var resumo = service.summary();

        assertValor("1000.00", resumo.getIncome());
        assertValor("200.00", resumo.getExpense());
        assertValor("800.00", resumo.getBalance());
    }

    @Test
    void resumoDeveAgruparSoDespesasPorCategoria() {
        when(repository.findAll()).thenReturn(List.of(
                criar("1000.00", "trabalho", TransactionType.INCOME),
                criar("100.00", "alimentacao", TransactionType.EXPENSE),
                criar("50.00", "alimentacao", TransactionType.EXPENSE),
                criar("30.00", "transporte", TransactionType.EXPENSE)));

        var porCategoria = service.summary().getExpenseByCategory();

        assertEquals(2, porCategoria.size());
        assertValor("150.00", porCategoria.get("alimentacao"));
        assertValor("30.00", porCategoria.get("transporte"));
    }

    @Test
    void buscarIdInexistenteDeveLancarExcecao() {
        when(repository.findById(99L)).thenReturn(Optional.empty());

        assertThrows(TransactionNotFoundException.class, () -> service.findById(99L));
    }
}