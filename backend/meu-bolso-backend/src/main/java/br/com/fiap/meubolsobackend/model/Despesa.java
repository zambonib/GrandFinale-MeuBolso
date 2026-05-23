package br.com.fiap.meubolsobackend.model;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "TB_DESPESA")
public class Despesa {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_despesa")
    private Long id;

    @Column(name = "ds_despesa", nullable = false, length = 255)
    private String descricao;

    @Column(name = "vl_despesa", nullable = false)
    private Double valor;

    @Column(name = "dt_despesa", nullable = false)
    private LocalDate data;

    // Relacionamento: Muitas Despesas pertencem a Um Usuário
    @ManyToOne
    @JoinColumn(name = "id_usuario", nullable = false) // Nome da coluna de Chave Estrangeira (FK) no banco
    private Usuario usuario;

    // Construtor vazio obrigatório para o JPA
    public Despesa() {
    }

    // Getter and Setter
    public Long getId() {
        return id;
    }

    public String getDescricao() {
        return descricao;
    }

    public Double getValor() {
        return valor;
    }

    public LocalDate getData() {
        return data;
    }

    public Usuario getUsuario() {
        return usuario;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public void setDescricao(String descricao) {
        this.descricao = descricao;
    }

    public void setValor(Double valor) {
        this.valor = valor;
    }

    public void setData(LocalDate data) {
        this.data = data;
    }

    public void setUsuario(Usuario usuario) {
        this.usuario = usuario;
    }
}