package br.com.fiap.meubolsobackend.repository;

import br.com.fiap.meubolsobackend.model.Despesa;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface DespesaRepository extends JpaRepository<Despesa, Long> {
}