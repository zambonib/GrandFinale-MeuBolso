package br.com.fiap.meubolsobackend.repository;

import br.com.fiap.meubolsobackend.model.Receita;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ReceitaRepository extends JpaRepository<Receita, Long> {
}