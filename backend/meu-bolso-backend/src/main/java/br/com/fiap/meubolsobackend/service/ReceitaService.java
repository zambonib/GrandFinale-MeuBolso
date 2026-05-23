package br.com.fiap.meubolsobackend.service;

import br.com.fiap.meubolsobackend.model.Receita;
import br.com.fiap.meubolsobackend.repository.ReceitaRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ReceitaService {

    private final ReceitaRepository receitaRepository;

    public ReceitaService(ReceitaRepository receitaRepository) {
        this.receitaRepository = receitaRepository;
    }

    public Receita salvar(Receita receita) {
        return receitaRepository.save(receita);
    }

    public List<Receita> listarTodas() {
        return receitaRepository.findAll();
    }

    public Optional<Receita> buscarPorId(Long id) {
        return receitaRepository.findById(id);
    }

    public Receita atualizar(Long id, Receita receitaAtualizada) {
        if (receitaRepository.existsById(id)) {
            receitaAtualizada.setId(id);
            return receitaRepository.save(receitaAtualizada);
        }
        return null;
    }

    public void deletar(Long id) {
        if (receitaRepository.existsById(id)) {
            receitaRepository.deleteById(id);
        }
    }
}