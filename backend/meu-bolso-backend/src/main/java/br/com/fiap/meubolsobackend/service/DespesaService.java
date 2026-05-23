package br.com.fiap.meubolsobackend.service;

import br.com.fiap.meubolsobackend.model.Despesa;
import br.com.fiap.meubolsobackend.repository.DespesaRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class DespesaService {

    private final DespesaRepository despesaRepository;

    public DespesaService(DespesaRepository despesaRepository) {
        this.despesaRepository = despesaRepository;
    }

    public Despesa salvar(Despesa despesa) {
        return despesaRepository.save(despesa);
    }

    public List<Despesa> listarTodas() {
        return despesaRepository.findAll();
    }

    public Optional<Despesa> buscarPorId(Long id) {
        return despesaRepository.findById(id);
    }

    public Despesa atualizar(Long id, Despesa despesaAtualizada) {
        if (despesaRepository.existsById(id)) {
            despesaAtualizada.setId(id);
            return despesaRepository.save(despesaAtualizada);
        }
        return null;
    }

    public void deletar(Long id) {
        if (despesaRepository.existsById(id)) {
            despesaRepository.deleteById(id);
        }
    }
}