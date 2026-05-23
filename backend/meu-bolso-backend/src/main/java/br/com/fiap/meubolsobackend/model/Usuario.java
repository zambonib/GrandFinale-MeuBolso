package br.com.fiap.meubolsobackend.model;

import jakarta.persistence.*;

@Entity
@Table(name = "TB_USUARIO") // Nome da tabela que será criada no Oracle
public class Usuario {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_usuario")
    private Long id;

    @Column(name = "nm_usuario", nullable = false, length = 100)
    private String nome;

    @Column(name = "nr_cpf", nullable = false, unique = true, length = 11)
    private String cpf;

    // Construtor vazio obrigatório para o JPA
    public Usuario() {
    }

    // Getter and Setter

    public Long getId() {
        return id;
    }

    public String getNome() {
        return nome;
    }

    public String getCpf() {
        return cpf;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public void setNome(String nome) {
        this.nome = nome;
    }

    public void setCpf(String cpf) {
        this.cpf = cpf;
    }
}
